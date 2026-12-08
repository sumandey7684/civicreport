import { useNavigate } from "react-router-dom";

type Capability = {
  title: string;
  description: string;
  href?: string;
  actionLabel?: string;
};

/**
 * Capabilities grounded in existing product surfaces only.
 * Routes: /report, /map, /account, /privacy-policy.
 */
const capabilities: Capability[] = [
  {
    title: "Issue reporting",
    description:
      "File a civic problem with a photo, category, and location so the record starts with evidence.",
    href: "/report",
    actionLabel: "Report an issue",
  },
  {
    title: "Map explorer",
    description:
      "Browse reported issues by ward and area to see what is already on record nearby.",
    href: "/map",
    actionLabel: "Open the map",
  },
  {
    title: "Report tracking",
    description:
      "Return to your account to follow the civic issues you submitted and their current status.",
    href: "/account",
    actionLabel: "View account",
  },
  {
    title: "Status updates",
    description:
      "Receive notices when a report moves forward so progress does not disappear after filing.",
  },
  {
    title: "Privacy and access",
    description:
      "Protected routes and a published privacy policy keep reporting behind authenticated access where required.",
    href: "/privacy-policy",
    actionLabel: "Read privacy policy",
  },
];

export const FeatureCards = () => {
  const navigate = useNavigate();

  return (
    <section
      className="border-t border-border bg-background py-16 sm:py-20 lg:py-24"
      aria-labelledby="features-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-muted-foreground">
              Capabilities
            </p>
            <h2
              id="features-heading"
              className="mt-3 max-w-sm text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
            >
              Tools for filing and following civic issues
            </h2>
          </div>
          <div className="flex items-end lg:col-span-7">
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              CivicReport covers the path from a photo-backed report to a public
              map record and an account view you can check again later.
            </p>
          </div>
        </div>

        <ol className="mt-2">
          {capabilities.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-3 border-b border-border py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
            >
              <div className="sm:col-span-1">
                <span className="font-mono text-xs tabular-nums text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="sm:col-span-4">
                <h3 className="text-base font-medium text-foreground sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <div className="sm:col-span-5">
                <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                  {item.description}
                </p>
              </div>

              <div className="sm:col-span-2 sm:flex sm:justify-end sm:self-start">
                {item.href && item.actionLabel ? (
                  <button
                    type="button"
                    onClick={() => navigate(item.href!)}
                    className="text-sm font-medium text-primary transition-colors hover:text-primary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.actionLabel}
                  </button>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
