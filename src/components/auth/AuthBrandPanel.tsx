import { Camera, MapPin, Users } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const impactCards = [
  {
    icon: Camera,
    title: "Report with clarity",
    body: "Document civic issues with photos and location so local teams can act with context.",
  },
  {
    icon: Users,
    title: "Participate locally",
    body: "Join neighbors in surfacing problems that shape safer, cleaner public spaces.",
  },
  {
    icon: MapPin,
    title: "Accountability in view",
    body: "Follow how reports move from submission toward resolution in your community.",
  },
] as const;

type AuthBrandPanelProps = {
  className?: string;
};

export function AuthBrandPanel({ className }: AuthBrandPanelProps) {
  const reduceMotion = useReducedMotion();

  return (
    <aside
      className={cn(
        "relative flex h-full flex-col justify-between overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12",
        className
      )}
      aria-label="CivicReport overview"
    >
      {/* Atmospheric shapes — CSS only, no glass/glow stack */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10" />
        <div className="absolute -bottom-24 -right-10 h-72 w-72 rounded-full bg-secondary/20" />
        <div className="absolute left-1/3 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full border border-primary/20 bg-primary/5" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(to right, hsl(var(--primary-foreground) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary-foreground) / 0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      <div className="relative z-10 space-y-6">
        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-primary-foreground/70">
            CivicReport
          </p>
          <h2 className="max-w-md text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
            A quieter way to raise civic issues
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-primary-foreground/80 sm:text-base">
            Built for citizens who want clear reporting, visible follow-through,
            and a shared record of what needs attention.
          </p>
        </div>

        <ul className="hidden space-y-3 md:block lg:space-y-3.5">
          {impactCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.li
                key={card.title}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.35, delay: 0.08 * index, ease: "easeOut" }
                }
                className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/10 px-4 py-3.5 backdrop-blur-[2px]"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary-foreground/15 text-primary-foreground">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-medium text-primary-foreground">
                      {card.title}
                    </p>
                    <p className="text-xs leading-relaxed text-primary-foreground/75 sm:text-sm">
                      {card.body}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ul>

        {/* Compact strip for smaller brand panel heights */}
        <ul className="flex gap-2 overflow-x-auto pb-1 md:hidden" aria-label="Platform focus">
          {impactCards.map((card) => {
            const Icon = card.icon;
            return (
              <li
                key={card.title}
                className="min-w-[11.5rem] rounded-lg border border-primary-foreground/15 bg-primary-foreground/10 px-3 py-2.5"
              >
                <div className="flex items-center gap-2 text-primary-foreground">
                  <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium">{card.title}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="relative z-10 mt-8 max-w-xs text-xs leading-relaxed text-primary-foreground/60 lg:mt-10">
        For communities that value transparent reporting over noise.
      </p>
    </aside>
  );
}
