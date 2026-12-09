import { cn } from "@/lib/utils";

export interface NavIconProps {
  className?: string;
}

/**
 * Polished filled glass-style icons for the CivicReport Liquid Glass navbar.
 * Uses `currentColor` with subtle dual-opacity tonal depth and clean cutouts
 * so every icon shares the same solid optical weight without extra backgrounds or glow.
 */

/** Filled civic mark — tonal glass block with solid primary map pin. */
export function NavBrandIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5 text-primary", className)}
    >
      <rect
        x="3.5"
        y="10.5"
        width="17"
        height="9.5"
        rx="2.25"
        fill="currentColor"
        fillOpacity="0.24"
      />
      <path
        d="M5.75 11.25h12.5"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3C9.24 3 7 5.24 7 8c0 3.45 4.2 7.55 4.66 7.98a.5.5 0 0 0 .68 0C12.8 15.55 17 11.45 17 8c0-2.76-2.24-5-5-5Zm0 6.75A1.75 1.75 0 1 0 12 6.25a1.75 1.75 0 0 0 0 3.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Filled bell with subtle tonal clapper. */
export function NavBellIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        d="M12 2.75a1.25 1.25 0 0 1 1.25 1.25v.38a6.25 6.25 0 0 1 5 6.12v3.35c0 .72.27 1.41.75 1.94l.56.61A1.1 1.1 0 0 1 18.75 18H5.25a1.1 1.1 0 0 1-.81-1.6l.56-.61c.48-.53.75-1.22.75-1.94V10.5a6.25 6.25 0 0 1 5-6.12V4A1.25 1.25 0 0 1 12 2.75Z"
        fill="currentColor"
      />
      <path
        d="M9.35 19.25a2.65 2.65 0 0 0 5.3 0h-5.3Z"
        fill="currentColor"
        fillOpacity="0.58"
      />
    </svg>
  );
}

/** Filled sun disc with solid rounded rays. */
export function NavSunIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <circle cx="12" cy="12" r="4.75" fill="currentColor" />
      <g fill="currentColor" fillOpacity="0.72">
        <rect x="11.1" y="2.25" width="1.8" height="3.1" rx="0.9" />
        <rect x="11.1" y="18.65" width="1.8" height="3.1" rx="0.9" />
        <rect x="2.25" y="11.1" width="3.1" height="1.8" rx="0.9" />
        <rect x="18.65" y="11.1" width="3.1" height="1.8" rx="0.9" />
        <rect
          x="5.05"
          y="5.05"
          width="1.8"
          height="3.1"
          rx="0.9"
          transform="rotate(-45 5.95 6.6)"
        />
        <rect
          x="17.15"
          y="15.85"
          width="1.8"
          height="3.1"
          rx="0.9"
          transform="rotate(-45 18.05 17.4)"
        />
        <rect
          x="17.15"
          y="5.05"
          width="1.8"
          height="3.1"
          rx="0.9"
          transform="rotate(45 18.05 6.6)"
        />
        <rect
          x="5.05"
          y="15.85"
          width="1.8"
          height="3.1"
          rx="0.9"
          transform="rotate(45 5.95 17.4)"
        />
      </g>
    </svg>
  );
}

/** Filled crescent moon with subtle tonal depth. */
export function NavMoonIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        d="M20.35 14.35a8.5 8.5 0 0 1-10.7-10.7.75.75 0 0 0-.96-.95 9.25 9.25 0 1 0 12.61 12.61.75.75 0 0 0-.95-.96Z"
        fill="currentColor"
      />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" fillOpacity="0.52" />
    </svg>
  );
}

/** Filled globe icon with tonal depth for language switcher. */
export function NavLanguageIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.22" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-1.08 1.66a7.53 7.53 0 0 0-6.1 5.59h3.49c.23-2.16.92-4.12 1.88-5.38.23-.08.48-.15.73-.21Zm2.16 0c.25.06.5.13.73.21.96 1.26 1.65 3.22 1.88 5.38h3.49a7.53 7.53 0 0 0-6.1-5.59ZM9.82 10.25h4.36c-.22-2.06-.92-3.92-1.89-4.96a.42.42 0 0 0-.58 0c-.97 1.04-1.67 2.9-1.89 4.96Zm-5 3.5a7.53 7.53 0 0 0 6.1 5.59 7.2 7.2 0 0 1-.73-.21c-.96-1.26-1.65-3.22-1.88-5.38H4.82Zm5 0c.22 2.06.92 3.92 1.89 4.96.16.17.42.17.58 0 .97-1.04 1.67-2.9 1.89-4.96H9.82Zm5.87 0c-.23 2.16-.92 4.12-1.88 5.38-.23.08-.48.15-.73.21a7.53 7.53 0 0 0 6.1-5.59h-3.49Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Filled microphone capsule with solid cradle and base. */
export function NavMicIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <rect x="8.5" y="2.75" width="7" height="11.25" rx="3.5" fill="currentColor" />
      <path
        d="M5.75 11.25a.9.9 0 0 1 .9.9 5.35 5.35 0 0 0 10.7 0 .9.9 0 0 1 1.8 0 7.16 7.16 0 0 1-6.25 7.1v1.7h2.35a.9.9 0 0 1 0 1.8h-6.5a.9.9 0 0 1 0-1.8h2.35v-1.7a7.16 7.16 0 0 1-6.25-7.1.9.9 0 0 1 .9-.9Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
    </svg>
  );
}

/** Filled user silhouette with subtle tonal shoulders. */
export function NavUserIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <circle cx="12" cy="7.75" r="4" fill="currentColor" />
      <path
        d="M4.5 19.25c0-3.31 3.36-5.5 7.5-5.5s7.5 2.19 7.5 5.5a1.5 1.5 0 0 1-1.5 1.5H6a1.5 1.5 0 0 1-1.5-1.5Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
    </svg>
  );
}

/** Filled rounded pill bars for mobile Sheet menu trigger. */
export function NavMenuIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <rect x="3.5" y="5.5" width="17" height="2.4" rx="1.2" fill="currentColor" />
      <rect
        x="3.5"
        y="10.8"
        width="17"
        height="2.4"
        rx="1.2"
        fill="currentColor"
        fillOpacity="0.78"
      />
      <rect
        x="3.5"
        y="16.1"
        width="13"
        height="2.4"
        rx="1.2"
        fill="currentColor"
        fillOpacity="0.62"
      />
    </svg>
  );
}

/** Filled document-plus icon for Report Issue (mobile nav). */
export function NavReportIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M6.5 2.75A2.25 2.25 0 0 0 4.25 5v14a2.25 2.25 0 0 0 2.25 2.25h11A2.25 2.25 0 0 0 19.75 19V8.62a2.25 2.25 0 0 0-.66-1.59l-3.62-3.62a2.25 2.25 0 0 0-1.59-.66H6.5ZM12 10.25a.85.85 0 0 1 .85.85v1.65h1.65a.85.85 0 0 1 0 1.7h-1.65v1.65a.85.85 0 0 1-1.7 0v-1.65H9.5a.85.85 0 0 1 0-1.7h1.65V11.1a.85.85 0 0 1 .85-.85Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Filled folded map with subtle tonal center panel for Map Explorer (mobile nav). */
export function NavMapIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        d="M3.25 6.35a1.5 1.5 0 0 1 1.03-1.42l4.22-1.41v15.4l-3.75 1.25a1.5 1.5 0 0 1-1.97-1.42V6.35Z"
        fill="currentColor"
      />
      <path
        d="M9.5 3.52 14.5 5.2v15.28l-5-1.68V3.52Z"
        fill="currentColor"
        fillOpacity="0.62"
      />
      <path
        d="M15.5 5.2l3.75-1.25a1.5 1.5 0 0 1 1.97 1.42v12.4a1.5 1.5 0 0 1-1.03 1.42l-4.69 1.56V5.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Filled info circle with clean cutout for About (mobile nav). */
export function NavInfoIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Zm0 4.5a1.15 1.15 0 1 0 0 2.3 1.15 1.15 0 0 0 0-2.3Zm-.9 4.1a.9.9 0 0 1 1.8 0v4.9a.9.9 0 0 1-1.8 0v-4.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Filled envelope with tonal flap for Contact (mobile nav). */
export function NavMailIcon({ className }: NavIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-4 w-4", className)}
    >
      <path
        d="M3.25 7.45A2.45 2.45 0 0 1 5.7 5h12.6a2.45 2.45 0 0 1 2.45 2.45v.33l-7.95 4.78a1.55 1.55 0 0 1-1.6 0L3.25 7.78v-.33Z"
        fill="currentColor"
        fillOpacity="0.72"
      />
      <path
        d="M3.25 9.48v7.07A2.45 2.45 0 0 0 5.7 19h12.6a2.45 2.45 0 0 0 2.45-2.45V9.48l-7.2 4.33a3 3 0 0 1-3.1 0l-7.2-4.33Z"
        fill="currentColor"
      />
    </svg>
  );
}
