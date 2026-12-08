/**
 * Homepage impact narrative — no fabricated platform-wide metrics.
 * Live counts belong on authenticated account surfaces when available.
 */
const outcomes = [
  {
    title: "A filed report stays on record",
    description:
      "Issues enter the system with photo and location context instead of disappearing into informal channels.",
  },
  {
    title: "Status can be followed over time",
    description:
      "Citizens can return to their account and notification feed to see whether work has moved forward.",
  },
  {
    title: "Location focuses attention",
    description:
      "The map explorer groups reports by ward and area so neighborhoods with open issues are easier to find.",
  },
  {
    title: "Resolution remains the goal",
    description:
      "The product path is report → review → progress → resolved, with the public record kept until work is done.",
  },
];

export const Stats = () => {
  return (
    <section
      className="border-t border-border bg-muted/20 py-16 sm:py-20 lg:py-24"
      aria-labelledby="impact-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-muted-foreground">
              Outcomes
            </p>
            <h2
              id="impact-heading"
              className="mt-3 max-w-xs text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
            >
              Built for accountability, not vanity metrics
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              This homepage does not show unverified totals or resolution rates.
              Impact here means a clear path from report to follow-up.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ul className="divide-y divide-border border-y border-border">
              {outcomes.map((item) => (
                <li
                  key={item.title}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7"
                >
                  <h3 className="text-base font-medium text-foreground sm:col-span-5">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:col-span-7 sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
