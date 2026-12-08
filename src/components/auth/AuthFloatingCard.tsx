import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AuthFloatingCardProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Quiet anchored caption surface — hairline only, no icon chrome.
 * Kept for rare use next to the illustration; not a metric card pattern.
 */
export function AuthFloatingCard({
  children,
  className,
}: AuthFloatingCardProps) {
  return (
    <div
      className={cn(
        "rounded-md border border-border/60 bg-card/95 px-3 py-2 text-xs leading-snug text-muted-foreground shadow-none dark:border-[#292929] dark:bg-[#0A0A0A]",
        className
      )}
    >
      {children}
    </div>
  );
}
