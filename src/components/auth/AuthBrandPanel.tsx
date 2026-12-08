import { AuthIllustration } from "@/components/auth/AuthIllustration";
import { cn } from "@/lib/utils";

type AuthBrandPanelProps = {
  className?: string;
};

/** Flat civic mark — map pin over a city block, no sparkle tile. */
function CivicMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-6 w-6 text-primary", className)}
    >
      <rect
        x="4"
        y="10"
        width="16"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M12 3.5C9.5 3.5 7.5 5.5 7.5 8c0 3.2 4.5 7.5 4.5 7.5S16.5 11.2 16.5 8c0-2.5-2-4.5-4.5-4.5z"
        fill="currentColor"
      />
      <circle cx="12" cy="8" r="1.6" className="fill-background" />
    </svg>
  );
}

export function AuthBrandPanel({ className }: AuthBrandPanelProps) {
  return (
    <aside
      className={cn(
        "relative flex h-full flex-col overflow-hidden px-6 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12",
        className
      )}
      aria-label="CivicReport overview"
    >
      {/* Brand row — left-aligned editorial, not centered template stack */}
      <div className="relative z-10 flex items-center gap-2.5">
        <CivicMark />
        <span className="text-[15px] font-medium tracking-tight text-foreground">
          CivicReport
        </span>
      </div>

      {/* Copy sits in calm space above the map */}
      <div className="relative z-10 mt-10 max-w-md lg:mt-14">
        <h2 className="text-[2rem] font-medium leading-[1.12] tracking-tight text-foreground sm:text-[2.35rem] lg:text-[2.6rem]">
          <span className="block">Your city,</span>
          <span className="block text-primary">your record.</span>
        </h2>
        <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
          Report civic problems, follow the route to resolution, and keep a
          public trail of what gets fixed.
        </p>
      </div>

      {/* The one bright moment */}
      <div className="relative z-10 mt-8 flex flex-1 items-center justify-center lg:mt-6">
        <AuthIllustration />
      </div>

      {/* Single anchored note — not a card cluster */}
      <p className="relative z-10 mt-6 max-w-sm text-xs leading-relaxed text-muted-foreground lg:mt-4">
        Mapped reports stay visible from filing to resolve — so accountability
        has a place on the city plan.
      </p>
    </aside>
  );
}
