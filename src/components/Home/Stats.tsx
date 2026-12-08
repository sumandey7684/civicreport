import { Users, CheckCircle, Clock, MapPin, Shield, Camera } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Homepage impact areas — no fabricated platform-wide metrics.
 * Account/Admin dashboards own live counts from authenticated data.
 * These cards describe outcomes the product is built to support.
 */
const impactAreas = [
  {
    icon: CheckCircle,
    label: "Issues Resolved",
    description:
      "Track issues from report through resolution so communities can see progress.",
    accent: "success" as const,
  },
  {
    icon: Users,
    label: "Active Citizens",
    description:
      "Give residents a clear path to report problems and follow updates.",
    accent: "primary" as const,
  },
  {
    icon: Clock,
    label: "Resolution Time",
    description:
      "Help administrators monitor how long issues take and where delays occur.",
    accent: "secondary" as const,
  },
  {
    icon: MapPin,
    label: "Areas Covered",
    description:
      "Explore reports by location so teams can focus on neighborhoods that need attention.",
    accent: "primary" as const,
  },
];

const focusAreas = [
  {
    icon: Users,
    title: "Citizen Satisfaction",
    description:
      "Support follow-up after resolutions so teams can learn from resident feedback.",
  },
  {
    icon: Shield,
    title: "Platform Availability",
    description: "Keep reporting and tracking available when citizens need them.",
  },
  {
    icon: Camera,
    title: "Faster Resolution",
    description:
      "Help teams move from paper-style intake to photo-backed digital reports.",
  },
];

const accentIcon = {
  primary: "bg-primary/10 text-primary",
  secondary: "bg-secondary/10 text-secondary",
  success: "bg-success/10 text-success",
};

export const Stats = () => {
  return (
    <section
      className="border-t border-border bg-muted/30 py-16 sm:py-20 lg:py-24"
      aria-labelledby="impact-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-2xl text-center sm:mb-16"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Platform impact
          </p>
          <h2
            id="impact-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Delivering results for communities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            CivicReport is built around outcomes citizens and administrators can
            follow — without presenting unverified headline figures here.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {impactAreas.map((area, index) => (
            <motion.div
              key={area.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              viewport={{ once: true }}
              className="rounded-lg border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <div
                className={`mb-4 flex h-10 w-10 items-center justify-center rounded-md ${accentIcon[area.accent]}`}
              >
                <area.icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {area.label}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {area.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-12 grid gap-8 border-t border-border pt-12 sm:grid-cols-3"
        >
          {focusAreas.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background">
                <item.icon
                  className="h-4 w-4 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-base font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
