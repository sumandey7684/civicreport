import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { HeroVisual } from "./HeroVisual";
import "./Hero.css";

export const Hero = () => {
  const navigate = useNavigate();

  const handleReportIssue = () => {
    navigate("/report");
  };

  const handleExploreMap = () => {
    navigate("/map");
  };

  return (
    <section
      className="hero-section relative border-b border-border bg-background"
      aria-label="Hero section"
    >
      <div className="container relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-16">
          {/* Primary content */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-muted-foreground">
              CivicReport
            </p>

            <h1 className="mt-4 max-w-md text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
              Follow a civic issue from report to resolution
            </h1>

            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              File a problem with a photo and location. Track each status update
              as local teams work on it. The record stays open until the work is
              done.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90"
                onClick={handleReportIssue}
              >
                Report an issue
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-md border-border bg-transparent px-6 text-sm font-medium text-foreground hover:bg-muted"
                onClick={handleExploreMap}
              >
                Explore reported issues
              </Button>
            </div>
          </div>

          {/* Visual storytelling */}
          <div className="lg:col-span-7">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
};
