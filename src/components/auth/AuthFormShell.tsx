import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type AuthFormShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

export function AuthFormShell({
  title,
  description,
  children,
  footer,
  className,
}: AuthFormShellProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[26rem]", className)}>
      <header className="mb-8 space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
          {title}
        </h1>
        {description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </header>

      <div className="space-y-6">{children}</div>

      {footer ? <div className="mt-8 space-y-3">{footer}</div> : null}
    </div>
  );
}
