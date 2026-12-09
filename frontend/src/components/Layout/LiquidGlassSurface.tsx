import {
  useEffect,
  useId,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface LiquidGlassSurfaceProps {
  children: ReactNode;
  className?: string;
  /** Thickness of the rounded glass bevel as a fraction of the shorter side (0.05–0.48). */
  bevel?: number;
  /** Strength of live-DOM Snell's-law edge refraction (0–2.0). */
  refraction?: number;
  /** Fresnel bevel highlight intensity (0–1). */
  edgeHighlight?: number;
  /** Micro-frost radius in CSS pixels (keep very low, 0–2px, for clear optical glass). */
  blur?: number;
  /** Backdrop saturation percentage (e.g. 135 = 135%). */
  saturate?: number;
  /** Enable subtle pointer-responsive specular reflection on fine pointers. */
  interactiveSheen?: boolean;
}

interface OpticalMaps {
  displacementUrl: string;
  fresnelUrl: string;
  scale: number;
  width: number;
  height: number;
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

/**
 * Chromium supports SVG filter references inside `backdrop-filter: url(#id)`.
 * Firefox & Safari reject `url(...)` inside `backdrop-filter`, so we feature-gate
 * the SVG filter strictly to Chromium and give Firefox/Safari a clear CSS optical
 * surface (low blur + specular rim + Fresnel bevel) instead of frosted glass.
 */
function supportsSvgBackdropFilter(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const ua = navigator.userAgent;
  const isChromium =
    /Chrome|Chromium|Edg\//.test(ua) && !/Firefox|FxiOS/.test(ua);
  const supportsBackdrop =
    typeof CSS !== "undefined" &&
    (CSS.supports("backdrop-filter", "blur(1px)") ||
      CSS.supports("-webkit-backdrop-filter", "blur(1px)"));
  return isChromium && supportsBackdrop;
}

/**
 * Computes a rounded-rectangle signed distance field (SDF) normal + Snell's law
 * refraction (IOR = 1.48) displacement map and tight directional Fresnel rim map.
 *
 * Designed specifically for a wide, slender horizontal glass capsule:
 * - Preserves full vertical resolution (up to 96px) while capping horizontal
 *   resolution at 576px so the upper/lower curved meniscus is razor-sharp (~2ms).
 * - Confines strong bending to the curved bevel (`curve > 0`) plus subtle
 *   vertical cylindrical lens curvature across the glass body so lines and map
 *   features visibly bend as they pass behind the capsule.
 * - Concentrates Fresnel highlights tightly along the curved upper meniscus and
 *   a restrained lower-edge bounce rather than creating a cloudy interior band.
 */
function generateOpticalMaps(
  width: number,
  height: number,
  radius: number,
  bevel: number,
  refraction: number,
  edgeHighlight: number
): OpticalMaps | null {
  if (typeof document === "undefined" || width <= 0 || height <= 0) return null;

  const w = clamp(Math.round(width), 2, 576);
  const h = clamp(Math.round(height), 2, 96);

  const mapCanvas = document.createElement("canvas");
  mapCanvas.width = w;
  mapCanvas.height = h;
  const mapCtx = mapCanvas.getContext("2d");

  const fresnelCanvas = document.createElement("canvas");
  fresnelCanvas.width = w;
  fresnelCanvas.height = h;
  const fresnelCtx = fresnelCanvas.getContext("2d");

  if (!mapCtx || !fresnelCtx) return null;

  const pixels = mapCtx.createImageData(w, h);
  const highlights = fresnelCtx.createImageData(w, h);

  const r = clamp(radius, 1, Math.min(width, height) / 2);
  const rim = Math.max(2, Math.min(width, height) * clamp(bevel, 0.05, 0.48));
  const strength = clamp(refraction, 0, 2);
  const highlight = clamp(edgeHighlight, 0, 1);

  // Max displacement distance (maps R/G channel range [0..255] around neutral 128)
  const extent = Math.max(1, rim * 1.15 * Math.max(strength, 0.01));

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = ((x + 0.5) / w) * width - width / 2;
      const py = ((y + 0.5) / h) * height - height / 2;

      const qx = Math.abs(px) - width / 2 + r;
      const qy = Math.abs(py) - height / 2 + r;
      const ax = Math.max(qx, 0);
      const ay = Math.max(qy, 0);
      const len = Math.hypot(ax, ay);

      // Signed distance inward from the capsule perimeter
      const inside = -(len + Math.min(Math.max(qx, qy), 0) - r);
      const nx = Math.sign(px) * (len ? ax / len : Number(qx > qy));
      const ny = Math.sign(py) * (len ? ay / len : Number(qy >= qx));

      // 0 inside flat core, ramping to 1 at outer curved glass edge
      const curve = clamp(1 - inside / rim, 0, 1);
      const i = 4 * (y * w + x);

      // Keep the flat interior strictly neutral (0px displacement)
      let dx = 0;
      let dy = 0;

      if (curve > 0.001) {
        // Gentle, strictly monotonic outward convex-lens refraction along the curved rim.
        // Clamped so edge refraction stays localized and never wraps/mirrors content.
        const incident = Math.asin(clamp(curve, 0, 0.9));
        const bend =
          Math.tan(incident - Math.asin(Math.sin(incident) / 1.48)) *
          rim *
          strength;

        dx = nx * bend;
        dy = ny * bend;

        // Sharp outer-rim Fresnel specular highlight (directional: strong top meniscus, restrained lower bounce)
        const nz = Math.sqrt(Math.max(0, 1 - curve * curve));
        const fresnel = Math.pow(1 - nz, 5);
        const topLight = clamp(-ny * 0.9 - nx * 0.25, 0, 1);
        const bottomBounce = clamp(ny * 0.85 + nx * 0.2, 0, 1) * 0.36;
        const directional = Math.max(topLight, bottomBounce, 0.14);

        const rimBand = Math.pow(curve, 2.6);
        const alpha = clamp(
          255 * rimBand * fresnel * highlight * directional * 0.95,
          0,
          255
        );

        highlights.data[i] = 255;
        highlights.data[i + 1] = 255;
        highlights.data[i + 2] = 255;
        highlights.data[i + 3] = alpha;
      } else {
        highlights.data[i + 3] = 0;
      }

      pixels.data[i] = Math.round(clamp(128 + (127 * dx) / extent, 0, 255));
      pixels.data[i + 1] = Math.round(clamp(128 + (127 * dy) / extent, 0, 255));
      pixels.data[i + 2] = 128;
      pixels.data[i + 3] = 255;
    }
  }

  mapCtx.putImageData(pixels, 0, 0);
  fresnelCtx.putImageData(highlights, 0, 0);

  return {
    displacementUrl: mapCanvas.toDataURL(),
    fresnelUrl: fresnelCanvas.toDataURL(),
    scale: 2 * extent,
    width: Math.round(width),
    height: Math.round(height),
  };
}

export function LiquidGlassSurface({
  children,
  className,
  bevel = 0.24,
  refraction = 0.55,
  edgeHighlight = 0.78,
  blur = 0.8,
  saturate = 135,
  interactiveSheen = true,
}: LiquidGlassSurfaceProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);
  const lastSizeRef = useRef<{ w: number; h: number; r: number }>({
    w: 0,
    h: 0,
    r: 0,
  });

  const prefersReducedMotion = useReducedMotion();
  const rawId = useId();
  const filterId = `civic-lg-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const [svgBackdropSupported, setSvgBackdropSupported] = useState(false);
  const [maps, setMaps] = useState<OpticalMaps | null>(null);

  useEffect(() => {
    setSvgBackdropSupported(supportsSvgBackdropFilter());
  }, []);

  useEffect(() => {
    const node = hostRef.current;
    if (!node) return;

    lastSizeRef.current = { w: 0, h: 0, r: 0 };

    let timer: ReturnType<typeof setTimeout> | undefined;

    const compute = () => {
      const rect = node.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const computedRadius = getComputedStyle(node).borderTopLeftRadius;
      const radius = computedRadius.includes("%")
        ? (Math.min(rect.width, rect.height) * parseFloat(computedRadius)) / 100
        : parseFloat(computedRadius) || Math.min(rect.width, rect.height) / 2;

      const w = Math.round(rect.width);
      const h = Math.round(rect.height);
      const r = Math.round(radius);

      if (
        Math.abs(lastSizeRef.current.w - w) <= 1 &&
        Math.abs(lastSizeRef.current.h - h) <= 1 &&
        Math.abs(lastSizeRef.current.r - r) <= 1
      ) {
        return;
      }

      lastSizeRef.current = { w, h, r };
      const nextMaps = generateOpticalMaps(
        w,
        h,
        r,
        bevel,
        refraction,
        edgeHighlight
      );
      if (nextMaps) setMaps(nextMaps);
    };

    const scheduleCompute = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(compute, 120);
    };

    compute();

    const observer = new ResizeObserver(scheduleCompute);
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (timer) clearTimeout(timer);
    };
  }, [bevel, refraction, edgeHighlight]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!interactiveSheen || prefersReducedMotion || e.pointerType !== "mouse") {
      return;
    }
    const host = hostRef.current;
    const sheen = sheenRef.current;
    if (!host || !sheen) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const rect = host.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      sheen.style.setProperty("--lg-x", `${x.toFixed(1)}px`);
      sheen.style.setProperty("--lg-y", `${y.toFixed(1)}px`);
      sheen.style.opacity = "1";
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  const useSvgRefraction =
    svgBackdropSupported && refraction > 0 && Boolean(maps);

  const blurStr = blur > 0 ? `blur(${blur}px) ` : "";
  const cssFallbackBackdrop = `blur(${Math.max(blur, 2)}px) saturate(${saturate}%)`;
  const activeBackdrop = useSvgRefraction
    ? `${blurStr}url("#${filterId}") saturate(${saturate}%)`
    : cssFallbackBackdrop;

  return (
    <div
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-liquid-mode={useSvgRefraction ? "svg-refraction" : "css-optical"}
      className={cn("civic-liquid-capsule", className)}
    >
      {/* Hidden SVG live-DOM refraction filter (Chromium).
          Explicit userSpaceOnUse pixel dimensions matching the capsule are required
          so Chromium resolves feImage across the full capsule instead of a 0x0 viewport. */}
      {useSvgRefraction && maps && (
        <svg
          aria-hidden="true"
          width={maps.width}
          height={maps.height}
          className="pointer-events-none absolute left-0 top-0 opacity-0"
        >
          <defs>
            <filter
              id={filterId}
              filterUnits="userSpaceOnUse"
              primitiveUnits="userSpaceOnUse"
              x={0}
              y={0}
              width={maps.width}
              height={maps.height}
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={maps.displacementUrl}
                x={0}
                y={0}
                width={maps.width}
                height={maps.height}
                preserveAspectRatio="none"
                result="displacementMap"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="displacementMap"
                scale={maps.scale}
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Layer 1: Clear optical glass body + live-DOM displacement refraction */}
      <span
        aria-hidden="true"
        className="civic-liquid-backdrop"
        style={{
          backdropFilter: activeBackdrop,
          WebkitBackdropFilter: cssFallbackBackdrop,
        }}
      />

      {/* Layer 2: Tight directional Fresnel curved-bevel glint */}
      {maps && (
        <span
          aria-hidden="true"
          className="civic-liquid-fresnel"
          style={{
            backgroundImage: `url("${maps.fresnelUrl}")`,
          }}
        />
      )}

      {/* Layer 3: Razor-thin directional specular rim (top highlight + lower caustic) */}
      <span aria-hidden="true" className="civic-liquid-rim" />

      {/* Layer 4: Subtle pointer-responsive specular glint (fine pointer only) */}
      {interactiveSheen && !prefersReducedMotion && (
        <span
          ref={sheenRef}
          aria-hidden="true"
          className="civic-liquid-sheen"
        />
      )}

      {children}
    </div>
  );
}
