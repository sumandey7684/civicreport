import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import { cn } from "@/lib/utils";

type AuthSplitLayoutProps = {
  children: ReactNode;
  brandPanel?: ReactNode;
  className?: string;
};

export function AuthSplitLayout({
  children,
  brandPanel,
  className,
}: AuthSplitLayoutProps) {
  return (
    <div
      className={cn(
        "relative min-h-[100svh] bg-background text-foreground",
        className
      )}
    >
      <div className="grid min-h-[100svh] lg:grid-cols-2">
        {/* Brand column — shortened on mobile/tablet, full height on desktop */}
        <div className="relative bg-primary text-primary-foreground lg:min-h-[100svh]">
          <div className="absolute left-3 top-3 z-20 sm:left-5 sm:top-5">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-md border border-primary-foreground/20 bg-primary-foreground/10 px-2.5 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground/40"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Home
            </Link>
          </div>
          {brandPanel ?? (
            <AuthBrandPanel className="min-h-[13.5rem] pt-14 sm:min-h-[16rem] lg:min-h-full lg:pt-12" />
          )}
        </div>

        {/* Form column */}
        <div className="relative flex items-start justify-center px-4 py-8 sm:px-8 sm:py-12 lg:items-center lg:px-12 lg:py-16">
          <div className="absolute right-3 top-3 z-20 sm:right-5 sm:top-5">
            <ThemeToggle />
          </div>
          <div className="w-full pt-10 lg:pt-0">{children}</div>
        </div>
      </div>
    </div>
  );
}
