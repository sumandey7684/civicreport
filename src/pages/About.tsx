import React from "react";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const principles = [
  {
    title: "Open reporting",
    description:
      "Civic issues enter the record with a photo, category, and location so the details stay attached to the case.",
  },
  {
    title: "Citizen participation",
    description:
      "Anyone with an account can file a problem from their neighborhood and return later to check its status.",
  },
  {
    title: "A clear path to follow-up",
    description:
      "The product path is report, review, progress, and resolution—so filed issues do not disappear into informal channels.",
  },
];

const steps = [
  {
    title: "Report an issue",
    description:
      "Describe the problem, add a photo, choose a category, and attach a location so the record starts with evidence.",
  },
  {
    title: "Keep the record organized",
    description:
      "Reports use categories and location context so they can be reviewed and forwarded along the existing workflow.",
  },
  {
    title: "Track what happens next",
    description:
      "Return to your account and notification feed to see whether a report has moved forward.",
  },
];

/** Quiet route-line mark — same civic signature used sparingly on the homepage. */
function RouteMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M28 148 C72 148 88 72 140 72 C192 72 208 148 268 148"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-border"
      />
      <path
        d="M28 148 C72 148 88 72 140 72"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="text-primary"
      />
      <circle cx="28" cy="148" r="4" className="fill-background stroke-border" strokeWidth="1.5" />
      <circle cx="140" cy="72" r="5" className="fill-primary stroke-background" strokeWidth="2" />
      <circle cx="268" cy="148" r="4" className="fill-background stroke-border" strokeWidth="1.5" />
    </svg>
  );
}

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Intro */}
        <section
          className="border-b border-border"
          aria-labelledby="about-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 lg:items-end">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Back to home
                </button>

                <p className="mt-6 text-xs font-medium text-muted-foreground">
                  About
                </p>
                <h1
                  id="about-heading"
                  className="mt-3 max-w-2xl text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-5xl"
                >
                  Civic reporting for neighborhoods that need a public record
                </h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  CivicReport helps citizens file civic problems with photos and
                  location, browse what is already on the map, and follow status
                  from an authenticated account.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Button
                    size="lg"
                    className="h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90"
                    onClick={() => navigate("/report")}
                  >
                    Report an issue
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-11 rounded-md border-border bg-transparent px-6 text-sm font-medium text-foreground hover:bg-muted"
                    onClick={() => navigate("/map")}
                  >
                    Open the map
                  </Button>
                </div>
              </div>

              <div className="flex items-end justify-start lg:col-span-5 lg:justify-end">
                <RouteMark className="h-36 w-full max-w-sm text-foreground sm:h-44" />
              </div>
            </div>
          </div>
        </section>

        {/* Purpose */}
        <section
          className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
          aria-labelledby="purpose-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-muted-foreground">
                  Purpose
                </p>
                <h2
                  id="purpose-heading"
                  className="mt-3 max-w-xs text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  Bridge citizens and the issues they report
                </h2>
              </div>
              <div className="space-y-5 lg:col-span-7 lg:col-start-6">
                <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  CivicReport is a crowdsourced issue reporting system. It gives
                  people a structured way to put local problems on record—
                  potholes, waste, lighting, and other neighborhood concerns—
                  instead of relying only on informal channels.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  Reports stay attached to location and status so citizens can
                  see what has been filed nearby and check whether their own
                  submissions have moved forward.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Principles — retained from prior About themes, without icon cards */}
        <section
          className="border-b border-border bg-muted/20 py-16 sm:py-20 lg:py-24"
          aria-labelledby="principles-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-muted-foreground">
                  What guides the product
                </p>
                <h2
                  id="principles-heading"
                  className="mt-3 max-w-sm text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  Transparency, participation, and follow-through
                </h2>
              </div>
              <div className="flex items-end lg:col-span-7">
                <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  These themes come from the existing About content. They
                  describe how CivicReport is meant to work—not awards or
                  unverified impact claims.
                </p>
              </div>
            </div>

            <ol className="mt-2">
              {principles.map((item, index) => (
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
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* How it works */}
        <section
          className="border-b border-border bg-background py-16 sm:py-20 lg:py-24"
          aria-labelledby="how-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-muted-foreground">
                How it works
              </p>
              <h2
                id="how-heading"
                className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
              >
                From a filed report to a status you can check
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                The flow mirrors the live product surfaces: report form, map
                explorer, and account tracking.
              </p>
            </div>

            <ol className="mt-12 divide-y divide-border border-y border-border">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="text-lg font-medium tracking-tight text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <div className="sm:col-span-6">
                    <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="bg-background py-16 sm:py-20 lg:py-24"
          aria-labelledby="about-cta-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium text-muted-foreground">
                  Get started
                </p>
                <h2
                  id="about-cta-heading"
                  className="mt-3 max-w-xl text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  Put a local issue on record
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  File a report with photo and location, explore wards on the
                  map, or open your account to follow status. Questions about
                  the platform belong on the contact page.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5 lg:justify-end">
                <Button
                  size="lg"
                  className="h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90"
                  onClick={() => navigate("/report")}
                >
                  Report an issue
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-11 rounded-md border-border bg-transparent px-6 text-sm font-medium text-foreground hover:bg-muted"
                  onClick={() => navigate("/contact")}
                >
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
