import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Camera,
  MapPin,
  Bell,
  Users,
  BarChart3,
  Shield,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Camera,
    title: "Smart Issue Reporting",
    description:
      "Capture and report civic issues with photo uploads, issue categorization, and location detection.",
    badge: "Mobile-First",
  },
  {
    icon: MapPin,
    title: "Interactive Map Explorer",
    description:
      "Visualize community issues on an interactive map with real-time status updates.",
    badge: "Real-time",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Get instant updates on your reported issues and community developments.",
    badge: "Instant",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description:
      "Track resolution times, issue trends, and community engagement metrics.",
    badge: "Admin",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description:
      "Collaborate with fellow citizens and earn civic engagement badges.",
    badge: "Social",
  },
  {
    icon: Shield,
    title: "Data Privacy & Security",
    description:
      "Protects reports and account data with privacy-minded access controls for civic use.",
    badge: "Secure",
  },
];

export const FeatureCards = () => {
  return (
    <section
      className="border-t border-border bg-background py-16 sm:py-20 lg:py-24"
      aria-labelledby="features-heading"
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
            Platform features
          </p>
          <h2
            id="features-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Built for modern civic engagement
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Comprehensive tools designed for citizens, administrators, and
            government officials to collaborate effectively.
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex"
            >
              <Card className="card-civic flex h-full w-full flex-col border-border bg-card shadow-none transition-colors hover:border-primary/30">
                <CardHeader className="space-y-4 pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-muted">
                      <feature.icon
                        className="h-5 w-5 text-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="rounded-md border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {feature.badge}
                    </span>
                  </div>
                  <CardTitle className="text-lg font-semibold leading-snug text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
