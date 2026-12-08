import { cn } from "@/lib/utils";

type HeroVisualProps = {
  className?: string;
};

/**
 * CivicReport signature visual: a mapped street with one report pin,
 * a route line, and the status journey that keeps the issue visible.
 */
export function HeroVisual({ className }: HeroVisualProps) {
  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden rounded-md border border-border bg-card",
        className
      )}
    >
      <svg
        viewBox="0 0 560 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="A street map showing one civic report pin connected by a route line to its resolution status"
      >
        {/* Map plane */}
        <rect
          x="16"
          y="16"
          width="360"
          height="388"
          rx="2"
          className="fill-muted/40 dark:fill-[#0A0A0A]"
        />
        <rect
          x="16"
          y="16"
          width="360"
          height="388"
          rx="2"
          className="stroke-border"
          strokeWidth="1"
        />

        {/* Quiet street grid — structural, not decorative wash */}
        <g className="stroke-border" strokeWidth="1" opacity="0.7">
          <path d="M16 88 H376" />
          <path d="M16 168 H376" />
          <path d="M16 248 H376" />
          <path d="M16 328 H376" />
          <path d="M88 16 V404" />
          <path d="M168 16 V404" />
          <path d="M248 16 V404" />
          <path d="M320 16 V404" />
        </g>

        {/* Building massing — neutral tones only */}
        <g>
          <rect
            x="36"
            y="196"
            width="40"
            height="120"
            rx="2"
            className="fill-foreground/15 dark:fill-foreground/20"
          />
          <rect
            x="96"
            y="148"
            width="56"
            height="168"
            rx="2"
            className="fill-foreground/20 dark:fill-foreground/25"
          />
          <rect
            x="172"
            y="220"
            width="48"
            height="96"
            rx="2"
            className="fill-foreground/12 dark:fill-foreground/18"
          />
          <rect
            x="244"
            y="124"
            width="64"
            height="192"
            rx="2"
            className="fill-foreground/18 dark:fill-foreground/22"
          />
          <rect
            x="324"
            y="188"
            width="36"
            height="128"
            rx="2"
            className="fill-foreground/14 dark:fill-foreground/20"
          />
          {/* Window rhythm */}
          <g className="fill-background" opacity="0.55">
            <rect x="106" y="164" width="8" height="8" rx="1" />
            <rect x="120" y="164" width="8" height="8" rx="1" />
            <rect x="106" y="184" width="8" height="8" rx="1" />
            <rect x="120" y="184" width="8" height="8" rx="1" />
            <rect x="254" y="144" width="10" height="10" rx="1" />
            <rect x="272" y="144" width="10" height="10" rx="1" />
            <rect x="254" y="168" width="10" height="10" rx="1" />
            <rect x="272" y="168" width="10" height="10" rx="1" />
          </g>
        </g>

        {/* Signature route line: report → follow-up */}
        <path
          d="M128 300 C160 250, 200 210, 236 188 C270 168, 300 150, 332 112"
          className="stroke-primary"
          strokeWidth="2"
          strokeDasharray="5 6"
          strokeLinecap="round"
          fill="none"
          opacity="0.9"
        />

        {/* Report pin at the problem location */}
        <g transform="translate(116 276)">
          <path
            d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z"
            className="fill-primary"
          />
          <circle cx="12" cy="12" r="4" className="fill-primary-foreground" />
        </g>

        {/* Destination marker — resolution point */}
        <g transform="translate(320 92)">
          <circle
            cx="12"
            cy="12"
            r="10"
            className="fill-background stroke-primary"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="3.5" className="fill-primary" />
        </g>

        {/* Anchored report callout — product UI, not a floating stat */}
        <g transform="translate(148 268)">
          <rect
            x="0"
            y="0"
            width="168"
            height="72"
            rx="2"
            className="fill-card stroke-border"
            strokeWidth="1"
          />
          <text
            x="12"
            y="22"
            className="fill-muted-foreground"
            style={{
              fontSize: "10px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            CR-2041 · Ward 12
          </text>
          <text
            x="12"
            y="42"
            className="fill-foreground"
            style={{
              fontSize: "13px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            Streetlight out
          </text>
          <text
            x="12"
            y="60"
            className="fill-primary"
            style={{
              fontSize: "11px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            In progress
          </text>
        </g>

        {/* Status journey panel — right of map */}
        <g transform="translate(392 48)">
          <rect
            x="0"
            y="0"
            width="152"
            height="324"
            rx="2"
            className="fill-background stroke-border"
            strokeWidth="1"
          />
          <text
            x="16"
            y="32"
            className="fill-muted-foreground"
            style={{
              fontSize: "11px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Issue journey
          </text>
          <text
            x="16"
            y="54"
            className="fill-foreground"
            style={{
              fontSize: "14px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            CR-2041
          </text>

          {/* Vertical route through statuses */}
          <line
            x1="28"
            y1="88"
            x2="28"
            y2="280"
            className="stroke-border"
            strokeWidth="1.5"
          />
          <line
            x1="28"
            y1="88"
            x2="28"
            y2="200"
            className="stroke-primary"
            strokeWidth="1.5"
          />

          {/* Step: Reported */}
          <circle
            cx="28"
            cy="96"
            r="5"
            className="fill-primary stroke-primary"
            strokeWidth="1.5"
          />
          <text
            x="44"
            y="92"
            className="fill-foreground"
            style={{
              fontSize: "12px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            Reported
          </text>
          <text
            x="44"
            y="108"
            className="fill-muted-foreground"
            style={{
              fontSize: "10px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Photo and location filed
          </text>

          {/* Step: Under review */}
          <circle
            cx="28"
            cy="164"
            r="5"
            className="fill-background stroke-primary"
            strokeWidth="1.5"
          />
          <circle cx="28" cy="164" r="2.5" className="fill-primary" />
          <text
            x="44"
            y="160"
            className="fill-foreground"
            style={{
              fontSize: "12px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            Under review
          </text>
          <text
            x="44"
            y="176"
            className="fill-muted-foreground"
            style={{
              fontSize: "10px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Routed to local team
          </text>

          {/* Step: In progress (active) */}
          <circle
            cx="28"
            cy="232"
            r="6"
            className="fill-primary stroke-primary"
            strokeWidth="1.5"
          />
          <circle cx="28" cy="232" r="2.5" className="fill-primary-foreground" />
          <text
            x="44"
            y="228"
            className="fill-foreground"
            style={{
              fontSize: "12px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
              fontWeight: 500,
            }}
          >
            In progress
          </text>
          <text
            x="44"
            y="244"
            className="fill-muted-foreground"
            style={{
              fontSize: "10px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Work scheduled on site
          </text>

          {/* Step: Resolved (awaiting) */}
          <circle
            cx="28"
            cy="296"
            r="5"
            className="fill-background stroke-border"
            strokeWidth="1.5"
          />
          <text
            x="44"
            y="292"
            className="fill-muted-foreground"
            style={{
              fontSize: "12px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Resolved
          </text>
          <text
            x="44"
            y="308"
            className="fill-muted-foreground"
            style={{
              fontSize: "10px",
              fontFamily: "ui-sans-serif, system-ui, sans-serif",
            }}
          >
            Stays on the public record
          </text>
        </g>
      </svg>
      <figcaption className="sr-only">
        Illustration of a civic report on a city map linked by a route line to
        its status journey from reported through resolution
      </figcaption>
    </figure>
  );
}
