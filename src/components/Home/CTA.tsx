import { Button } from "@/components/ui/button";
import {
  Camera,
  Users,
  Shield,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export const CTA = () => {
  const navigate = useNavigate();

  return (
    <section
      className="border-t border-border bg-background py-16 sm:py-20 lg:py-24"
      aria-labelledby="cta-heading"
    >
      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Ready to get started?
          </p>

          <h2
            id="cta-heading"
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Join citizens making a difference
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Start reporting issues, tracking progress, and building stronger
            communities today. Your voice helps local teams act on what matters.
          </p>

          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button
              size="lg"
              className="btn-civic-primary h-11 px-6 text-base"
              onClick={() => navigate("/report")}
              aria-label="Report Your First Issue"
            >
              <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
              Report Your First Issue
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="h-11 border-border bg-background px-6 text-base text-foreground hover:bg-muted"
              onClick={() =>
                window.open(
                  "https://chat.whatsapp.com/L0rzJl06nnGLv1vwvP466G",
                  "_blank"
                )
              }
              aria-label="Join Community"
            >
              <Users className="mr-2 h-4 w-4" aria-hidden="true" />
              Join Community
            </Button>
          </div>

          <div className="mt-14 grid gap-8 border-t border-border pt-12 sm:grid-cols-3 sm:gap-6">
            {[
              {
                icon: Shield,
                title: "Government Verified",
                description:
                  "Designed for civic use with privacy and secure access practices in mind.",
              },
              {
                icon: Users,
                title: "Community Driven",
                description:
                  "Built by citizens, for citizens with transparent processes.",
              },
              {
                icon: Camera,
                title: "Mobile First",
                description:
                  "Optimized for smartphones with offline capabilities.",
              },
            ].map((indicator) => (
              <div
                key={indicator.title}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md border border-border bg-muted">
                  <indicator.icon
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {indicator.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {indicator.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
