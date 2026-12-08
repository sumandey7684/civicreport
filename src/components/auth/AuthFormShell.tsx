import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthFormShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  showBackLink?: boolean;
};

export function AuthFormShell({
  title,
  description,
  children,
  footer,
  className,
  showBackLink = true,
}: AuthFormShellProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[26rem]", className)}>
      {showBackLink ? (
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          Back to Home
        </Link>
      ) : null}

      <header className="mb-8 space-y-2">
        <h1 className="text-[1.75rem] font-medium tracking-tight text-foreground sm:text-[2rem]">
          {title}
        </h1>
        {description ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
      </header>

      <div className="space-y-5">{children}</div>

      {footer ? <div className="mt-8">{footer}</div> : null}
    </div>
  );
}

/** Sentence-case field label — quiet hierarchy, no tracked uppercase. */
export function AuthFieldLabel({
  htmlFor,
  children,
  trailing,
}: {
  htmlFor: string;
  children: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div className="mb-1.5 flex items-center justify-between gap-3">
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-foreground"
      >
        {children}
      </label>
      {trailing}
    </div>
  );
}
