import { cn } from "@/lib/utils";

type AuthIllustrationProps = {
  className?: string;
};

/**
 * One cohesive civic moment: a mapped city block with report pins
 * linked by route lines. Quiet geometry — richness lives here only.
 */
export function AuthIllustration({ className }: AuthIllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("mx-auto h-auto w-full max-w-[28rem]", className)}
      role="img"
      aria-label="Mapped city blocks with report locations linked by civic routes"
    >
      {/* Soft map plane */}
      <rect
        x="28"
        y="36"
        width="424"
        height="248"
        rx="4"
        className="fill-[hsl(214_28%_92%)] dark:fill-[hsl(220_16%_16%)]"
      />
      <rect
        x="28"
        y="36"
        width="424"
        height="248"
        rx="4"
        className="stroke-[hsl(215_25%_70%)] dark:stroke-[hsl(215_16%_32%)]"
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Quiet street grid inside the plane */}
      <g
        className="stroke-[hsl(215_30%_68%)] dark:stroke-[hsl(215_14%_36%)]"
        strokeWidth="1"
        opacity="0.35"
      >
        <path d="M28 96 H452" />
        <path d="M28 156 H452" />
        <path d="M28 216 H452" />
        <path d="M120 36 V284" />
        <path d="M220 36 V284" />
        <path d="M320 36 V284" />
        <path d="M400 36 V284" />
      </g>

      {/* Building massing — layered depth, navy family only */}
      <g>
        <rect
          x="52"
          y="168"
          width="48"
          height="88"
          rx="2"
          className="fill-[hsl(215_42%_34%)] dark:fill-[hsl(215_28%_42%)]"
        />
        <rect
          x="60"
          y="180"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.55"
        />
        <rect
          x="74"
          y="180"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.35"
        />
        <rect
          x="60"
          y="196"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.35"
        />
        <rect
          x="74"
          y="196"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(38_70%_58%)]"
          opacity="0.7"
        />

        <rect
          x="112"
          y="128"
          width="72"
          height="128"
          rx="2"
          className="fill-[hsl(215_50%_26%)] dark:fill-[hsl(215_32%_34%)]"
        />
        <rect
          x="124"
          y="144"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.5"
        />
        <rect
          x="144"
          y="144"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(145_40%_48%)]"
          opacity="0.65"
        />
        <rect
          x="124"
          y="164"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.35"
        />
        <rect
          x="144"
          y="164"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.5"
        />
        <rect
          x="134"
          y="208"
          width="28"
          height="48"
          rx="1.5"
          className="fill-[hsl(215_45%_18%)] dark:fill-[hsl(215_30%_22%)]"
        />

        <rect
          x="200"
          y="148"
          width="56"
          height="108"
          rx="2"
          className="fill-[hsl(215_38%_38%)] dark:fill-[hsl(215_26%_44%)]"
        />
        <rect
          x="212"
          y="164"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.45"
        />
        <rect
          x="230"
          y="164"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(0_55%_58%)]"
          opacity="0.55"
        />
        <rect
          x="212"
          y="184"
          width="10"
          height="10"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.35"
        />

        <rect
          x="272"
          y="112"
          width="64"
          height="144"
          rx="2"
          className="fill-[hsl(215_52%_24%)] dark:fill-[hsl(215_34%_32%)]"
        />
        <rect
          x="284"
          y="128"
          width="12"
          height="12"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.5"
        />
        <rect
          x="306"
          y="128"
          width="12"
          height="12"
          rx="1"
          className="fill-[hsl(38_70%_58%)]"
          opacity="0.6"
        />
        <rect
          x="284"
          y="150"
          width="12"
          height="12"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.35"
        />
        <rect
          x="306"
          y="150"
          width="12"
          height="12"
          rx="1"
          className="fill-[hsl(145_40%_48%)]"
          opacity="0.55"
        />
        <rect
          x="292"
          y="200"
          width="24"
          height="56"
          rx="1.5"
          className="fill-[hsl(215_45%_18%)] dark:fill-[hsl(215_30%_22%)]"
        />

        <rect
          x="352"
          y="160"
          width="44"
          height="96"
          rx="2"
          className="fill-[hsl(215_40%_32%)] dark:fill-[hsl(215_28%_40%)]"
        />
        <rect
          x="362"
          y="174"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.45"
        />
        <rect
          x="376"
          y="174"
          width="8"
          height="8"
          rx="1"
          className="fill-[hsl(215_55%_72%)]"
          opacity="0.3"
        />

        <rect
          x="408"
          y="188"
          width="28"
          height="68"
          rx="2"
          className="fill-[hsl(215_36%_40%)] dark:fill-[hsl(215_24%_46%)]"
        />
      </g>

      {/* Signature: civic route connecting report points */}
      <path
        d="M88 120 C140 72, 210 68, 248 108 C286 148, 330 128, 372 150"
        className="stroke-[hsl(215_70%_42%)] dark:stroke-[hsl(215_70%_58%)]"
        strokeWidth="1.75"
        strokeDasharray="5 6"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
      <path
        d="M248 108 C268 88, 300 78, 330 92"
        className="stroke-[hsl(215_45%_48%)] dark:stroke-[hsl(215_40%_55%)]"
        strokeWidth="1.25"
        strokeDasharray="3 5"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />

      {/* Report pins — restrained accents */}
      <g transform="translate(76 96)">
        <path
          d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z"
          className="fill-[hsl(215_78%_42%)]"
        />
        <circle cx="12" cy="12" r="4" fill="white" />
      </g>
      <g transform="translate(236 84)">
        <path
          d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z"
          className="fill-[hsl(145_48%_36%)]"
        />
        <circle cx="12" cy="12" r="4" fill="white" />
      </g>
      <g transform="translate(318 72)">
        <path
          d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z"
          className="fill-[hsl(38_78%_46%)]"
        />
        <circle cx="12" cy="12" r="4" fill="white" />
      </g>
      <g transform="translate(360 126)">
        <path
          d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20c0-6.6-5.4-12-12-12z"
          className="fill-[hsl(0_62%_46%)]"
        />
        <circle cx="12" cy="12" r="4" fill="white" />
      </g>

      {/* Anchored legend — belongs to the map, not a floating card */}
      <g transform="translate(48 52)">
        <rect
          x="0"
          y="0"
          width="118"
          height="28"
          rx="2"
          className="fill-[hsl(0_0%_100%)] dark:fill-[hsl(220_18%_14%)]"
          opacity="0.92"
        />
        <rect
          x="0"
          y="0"
          width="118"
          height="28"
          rx="2"
          className="stroke-[hsl(215_25%_70%)] dark:stroke-[hsl(215_14%_36%)]"
          strokeWidth="1"
          opacity="0.5"
        />
        <circle cx="14" cy="14" r="3.5" className="fill-[hsl(215_78%_42%)]" />
        <text
          x="26"
          y="18"
          className="fill-[hsl(220_20%_28%)] dark:fill-[hsl(210_20%_88%)]"
          style={{ fontSize: "11px", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}
        >
          Open reports
        </text>
      </g>
    </svg>
  );
}
