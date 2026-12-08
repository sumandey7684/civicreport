import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

export const CTA = () => {
  const navigate = useNavigate();

  return (
    <section
      className="border-t border-border bg-background py-16 sm:py-20 lg:py-24"
      aria-labelledby="cta-heading"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-muted-foreground">
              Next step
            </p>
            <h2
              id="cta-heading"
              className="mt-3 max-w-xl text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
            >
              File a report, then keep following it
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              Add a photo and location to put an issue on record. Explore what
              neighbors have already filed, or open your account later to check
              status.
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
              onClick={() => navigate("/map")}
            >
              Explore reported issues
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
