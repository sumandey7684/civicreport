import { useState } from "react";
import {
  Shield,
  Github,
  Twitter,
  Linkedin,
  Mail,
  Facebook,
  Send,
  Phone,
  MapPin,
  Camera,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import "./Footer.css";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/report", label: "Report Issue" },
  { href: "/map", label: "Map Explorer" },
  { href: "/contact", label: "Contact" },
];

const platformLinks = [
  { href: "tel:+917735248493", label: "Help Center" },
  { href: "#", label: "API Documentation" },
  { href: "#", label: "Admin Portal" },
  { href: "tel:+917735248493", label: "Contact Support" },
];

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "#", label: "Terms of Service" },
  { href: "#", label: "Data Protection" },
  { href: "#", label: "Accessibility" },
];

const socialLinks = [
  { Icon: Facebook, href: "#", label: "Facebook" },
  { Icon: Twitter, href: "https://www.x.com/sumxnnn", label: "X / Twitter" },
  {
    Icon: Linkedin,
    href: "https://www.linkedin.com/in/subhasish-rath-926b902a4",
    label: "LinkedIn",
  },
  {
    Icon: Github,
    href: "https://www.github.com/sumandey7684",
    label: "GitHub",
  },
  { Icon: Mail, href: "#", label: "Email" },
];

export const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="civic-footer mt-auto">
      {/* A. Top CTA band */}
      <div className="civic-footer-cta">
        <div className="container mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight text-[hsl(var(--footer-fg))] sm:text-3xl">
              Ready to improve your community?
            </h2>
            <p className="civic-footer-muted mt-2 text-sm leading-relaxed sm:text-base">
              Report civic issues with photos and location, or explore reports
              already filed across your area.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button
              asChild
              size="lg"
              className="h-11 bg-[hsl(var(--footer-accent))] px-6 text-white hover:bg-[hsl(var(--footer-accent)/0.9)]"
            >
              <a href="/report">
                <Camera className="mr-2 h-4 w-4" aria-hidden="true" />
                Report Issue
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-[hsl(var(--footer-border))] bg-transparent px-6 text-[hsl(var(--footer-fg))] hover:bg-[hsl(220_35%_14%)] hover:text-[hsl(var(--footer-fg))]"
            >
              <a href="/map">
                <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
                Map Explorer
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* B. Main footer */}
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5 sm:col-span-2 lg:col-span-1">
            <a href="/" className="inline-flex items-center gap-3 !text-[hsl(var(--footer-fg))]">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[hsl(var(--footer-accent))]">
                <Shield className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-semibold leading-tight">
                  CivicReport
                </span>
                <span className="civic-footer-muted block text-xs">
                  Building smarter communities together
                </span>
              </span>
            </a>
            <p className="civic-footer-muted max-w-xs text-sm leading-relaxed">
              A civic reporting platform for citizens and administrators to
              document issues, track progress, and collaborate on local
              improvements.
            </p>

            {/* Existing newsletter — behavior preserved */}
            <div className="space-y-2 pt-1">
              <p className="civic-footer-heading">Stay updated</p>
              <p className="civic-footer-muted text-xs leading-relaxed">
                Get the latest updates on civic improvements and community
                initiatives.
              </p>
              <form
                onSubmit={handleNewsletterSubmit}
                className="flex max-w-sm gap-2"
              >
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  aria-label="Email for updates"
                  className="civic-footer-input h-9"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="h-9 shrink-0 bg-[hsl(var(--footer-accent))] text-white hover:bg-[hsl(var(--footer-accent)/0.9)]"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? "Subscribed!" : "Subscribe"}
                  <Send className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="civic-footer-heading mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h3 className="civic-footer-heading mb-4">Platform</h3>
            <ul className="space-y-2.5">
              {platformLinks.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <a href={link.href} className="text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact — verified project details only */}
          <div>
            <h3 className="civic-footer-heading mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:support@civicreport.gov.in"
                  className="inline-flex items-start gap-2"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--footer-accent))]"
                    aria-hidden="true"
                  />
                  <span>support@civicreport.gov.in</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:admin@civicreport.gov.in"
                  className="inline-flex items-start gap-2"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--footer-accent))]"
                    aria-hidden="true"
                  />
                  <span>admin@civicreport.gov.in</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+917735248493"
                  className="inline-flex items-start gap-2"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--footer-success))]"
                    aria-hidden="true"
                  />
                  <span>+91 77352 48493</span>
                </a>
              </li>
              <li>
                <a href="/contact" className="inline-flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[hsl(var(--footer-accent))]"
                    aria-hidden="true"
                  />
                  <span>Contact page</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="civic-footer-social inline-flex h-9 w-9 items-center justify-center rounded-md"
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* C. Bottom legal bar */}
      <Separator className="bg-[hsl(var(--footer-border))]" />
      <div className="container mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="civic-footer-muted text-sm">
              © 2025 CivicReport. Built for Academic PPD lab. All rights
              reserved.
            </p>
            <p className="civic-footer-muted mt-1 text-xs">
              Developed by Team Technophiles for better governance
            </p>
          </div>
          <nav
            aria-label="Legal"
            className="flex flex-wrap gap-x-4 gap-y-2 text-sm"
          >
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};
