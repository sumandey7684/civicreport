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
  /** Thickness of the rounded glass bevel as a fraction of the shorter side (0.05–0.45). */
  bevel?: number;
  /** Strength of live-DOM Snell's-law edge refraction (0–1.5). */
  refraction?: number;
  /** Fresnel bevel highlight intensity (0–1). */
  edgeHighlight?: number;
  /** Backdrop blur radius in CSS pixels. */
  blur?: number;
  /** Backdrop saturation percentage (e.g. 180 = 180%). */
  saturate?: number;
  /** Enable subtle pointer-responsive caustic reflection on fine pointers. */
  interactiveSheen?: boolean;
}

interface OpticalMaps {
  displacementUrl: string;
  fresnelUrl: string;
  scale: number;
}

const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

/**
 * Chromium supports SVG filter references inside `backdrop-filter: url(#id)`.
 * Firefox & Safari reject or ignore `url(...)` inside `backdrop-filter`,
 * so we feature-gate the SVG url() strictly to Chromium and give Firefox/Safari
 * a pure CSS optical fallback that never drops blur/saturation.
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
 * refraction (IOR = 1.48) displacement map and directional Schlick Fresnel bevel map.
 *
 * Adapted for horizontal live-DOM glass capsules:
 * - Refraction is confined strictly to the curved rim (`curve > 0`) so interior
 *   text and icons remain optically neutral and razor-sharp.
 * - Canvas resolution is capped at 360px on the longest edge (~1ms compute).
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

  const factor = Math.min(1, 360 / Math.max(width, height));
  const w = Math.max(2, Math.round(width * factor));
  const h = Math.max(2, Math.round(height * factor));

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
  const rim = Math.max(2, Math.min(width, height) * clamp(bevel, 0.05, 0.45));
  const strength = clamp(refraction, 0, 1.5);
  const highlight = clamp(edgeHighlight, 0, 1);

  // Maximum physical pixel displacement along the rim
  const extent = Math.max(1, rim * 1.85 * Math.max(strength, 0.01));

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

      // 0 inside flat interior, ramping smoothly to 1 at outer curved rim
      const curve = clamp(1 - inside / rim, 0, 1);
      const i = 4 * (y * w + x);

      if (curve > 0.001) {
        const incident = Math.asin(clamp(curve, 0, 0.996));
        const bend =
          Math.tan(incident - Math.asin(Math.sin(incident) / 1.48)) *
          rim *
          strength;

        const dx = -nx * bend;
        const dy = -ny * bend;

        pixels.data[i] = clamp(128 + (127 * dx) / extent, 0, 255);
        pixels.data[i + 1] = clamp(128 + (127 * dy) / extent, 0, 255);
        pixels.data[i + 2] = 128;
        pixels.data[i + 3] = 255;

        // Directional Schlick Fresnel profile (stronger on top-left meniscus)
        const nz = Math.sqrt(Math.max(0, 1 - curve * curve));
        const fresnel = 0.045 + 0.955 * (1 - nz) ** 5;
        const directionalBias = clamp(
          0.62 + 0.38 * (-ny * 0.85 - nx * 0.32),
          0.25,
          1.15
        );
        const alpha = clamp(
          255 * curve * 0.62 * fresnel * highlight * directionalBias,
          0,
          255
        );

        highlights.data[i] = 248;
        highlights.data[i + 1] = 251;
        highlights.data[i + 2] = 255;
        highlights.data[i + 3] = alpha;
      } else {
        // Optically neutral interior (R=128, G=128 => zero displacement)
        pixels.data[i] = 128;
        pixels.data[i + 1] = 128;
        pixels.data[i + 2] = 128;
        pixels.data[i + 3] = 255;
        highlights.data[i + 3] = 0;
      }
    }
  }

  mapCtx.putImageData(pixels, 0, 0);
  fresnelCtx.putImageData(highlights, 0, 0);

  return {
    displacementUrl: mapCanvas.toDataURL(),
    fresnelUrl: fresnelCanvas.toDataURL(),
    scale: 2 * extent,
  };
}

export function LiquidGlassSurface({
  children,
  className,
  bevel = 0.22,
  refraction = 0.7,
  edgeHighlight = 0.6,
  blur = 9,
  saturate = 185,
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

    // Reset cached geometry when optical parameters change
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

      // Skip redundant recomputation for sub-pixel jitter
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

    // Initial synchronous paint so optical layers appear immediately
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

  const cssBackdrop = `blur(${blur}px) saturate(${saturate}%)`;
  const activeBackdrop = useSvgRefraction
    ? `url("#${filterId}") ${cssBackdrop}`
    : cssBackdrop;

  return (
    <div
      ref={hostRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-liquid-mode={useSvgRefraction ? "svg-refraction" : "css-optical"}
      className={cn("civic-liquid-capsule", className)}
    >
      {/* Hidden SVG refraction filter (Chromium live-DOM bevel optics) */}
      {useSvgRefraction && maps && (
        <svg
          aria-hidden="true"
          width="0"
          height="0"
          className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        >
          <defs>
            <filter
              id={filterId}
              x="0%"
              y="0%"
              width="100%"
              height="100%"
              colorInterpolationFilters="sRGB"
            >
              <feImage
                href={maps.displacementUrl}
                x="0%"
                y="0%"
                width="100%"
                height="100%"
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

      {/* Layer 1: Clear optical glass body + backdrop refraction/blur */}
      <span
        aria-hidden="true"
        className="civic-liquid-backdrop"
        style={{
          backdropFilter: activeBackdrop,
          WebkitBackdropFilter: cssBackdrop,
        }}
      />

      {/* Layer 2: SDF Fresnel bevel glaze */}
      {maps && (
        <span
          aria-hidden="true"
          className="civic-liquid-fresnel"
          style={{
            backgroundImage: `url("${maps.fresnelUrl}")`,
          }}
        />
      )}

      {/* Layer 3: Directional specular 1px rim mask */}
      <span aria-hidden="true" className="civic-liquid-rim" />

      {/* Layer 4: Subtle pointer-responsive caustic sheen (fine pointer only) */}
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
