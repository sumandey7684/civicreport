import type { ReactNode } from "react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import { cn } from "@/lib/utils";

type AuthSplitLayoutProps = {
  children: ReactNode;
  brandPanel?: ReactNode;
  className?: string;
  /** Allow the form column to scroll (signup / long forms). */
  scrollForm?: boolean;
};

export function AuthSplitLayout({
  children,
  brandPanel,
  className,
  scrollForm = false,
}: AuthSplitLayoutProps) {
  return (
    <div
      className={cn(
        "bg-background text-foreground dark:bg-black lg:h-[100svh] lg:overflow-hidden",
        className
      )}
    >
      <div className="grid min-h-[100svh] lg:h-[100svh] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {/* Left brand — pale in light, pure black in dark */}
        <div
          className={cn(
            "relative border-b border-border/70 dark:border-[#292929] lg:h-full lg:border-b-0 lg:border-r",
            "bg-[hsl(214_24%_96%)] dark:bg-black"
          )}
        >
          {brandPanel ?? <AuthBrandPanel className="lg:h-full" />}
        </div>

        {/* Right form — card in light, pure black in dark */}
        <div
          className={cn(
            "relative flex bg-card dark:bg-black",
            scrollForm
              ? "items-start overflow-y-auto"
              : "items-center lg:overflow-hidden",
            "justify-center px-6 py-10 sm:px-10 sm:py-12 lg:px-14"
          )}
        >
          <div className="absolute right-4 top-4 z-20 sm:right-6 sm:top-6">
            <ThemeToggle />
          </div>
          <div
            className={cn(
              "w-full max-w-[26rem]",
              scrollForm ? "py-4 lg:py-8" : "py-2"
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
