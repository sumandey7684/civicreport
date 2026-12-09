import { cn } from "@/lib/utils";
import "./Footer.css";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/report", label: "Report" },
  { href: "/map", label: "Map" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "Account" },
] as const;

const socialLinks = [
  { href: "https://www.x.com/sumxnnn", label: "X" },
  {
    href: "https://www.linkedin.com/in/subhasish-rath-926b902a4",
    label: "LinkedIn",
  },
  { href: "https://www.github.com/sumandey7684", label: "GitHub" },
] as const;

function CivicWordmarkMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("h-5 w-5 text-primary", className)}
    >
      <rect
        x="4"
        y="10"
        width="16"
        height="10"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M12 3.5C9.5 3.5 7.5 5.5 7.5 8c0 3.2 4.5 7.5 4.5 7.5S16.5 11.2 16.5 8c0-2.5-2-4.5-4.5-4.5z"
        fill="currentColor"
      />
      <circle cx="12" cy="8" r="1.6" className="fill-background" />
    </svg>
  );
}

export const Footer = () => {
  return (
    <footer className="civic-footer mt-auto border-t border-border bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="max-w-sm">
            <a
              href="/"
              className="inline-flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <CivicWordmarkMark />
              <span className="font-heading text-[15px] font-medium tracking-tight">
                CivicReport
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Report civic issues with photos and location, then follow them
              toward resolution.
            </p>
            <address className="mt-4 not-italic space-y-2.5 text-sm text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">
                  Bhubaneswar Municipal Corporation
                </p>
                <p className="mt-1 leading-relaxed">
                  Bhubaneswar Municipal Corporation, BMC - ICOMC Tower, Unit-IX,
                  In front of Satya Nagar Kali Temple on Janpath, Bhubaneswar -
                  751022, Odisha, India.
                </p>
              </div>
              <div className="space-y-1">
                <a
                  href="mailto:info@bmc.gov.in"
                  className="block transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Info Email: info@bmc.gov.in
                </a>
                <a
                  href="mailto:grievance@bmc.gov.in"
                  className="block transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Grievance Email: grievance@bmc.gov.in
                </a>
                <a
                  href="tel:1929"
                  className="block transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Helpline: 1929
                </a>
                <a
                  href="https://www.bmc.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Official Website: www.bmc.gov.in
                </a>
              </div>
            </address>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12 lg:gap-16">
            <nav aria-label="Footer">
              <p className="text-xs font-medium text-muted-foreground">
                Navigate
              </p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Social">
              <p className="text-xs font-medium text-muted-foreground">
                Elsewhere
              </p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {socialLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p className="text-xs text-muted-foreground">
            © 2026 CivicReport | Digital Civic Grievance Reporting Platform.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-4 gap-y-2">
            <a
              href="/privacy-policy"
              className="text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Privacy Policy
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};
