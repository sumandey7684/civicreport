import React, { useState } from "react";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import "./Contact.css";

/** Official BMC contacts supplied for this page — not invented. */
const BMC_ADDRESS =
  "Bhubaneswar Municipal Corporation, BMC - ICOMC Tower, Unit-IX, In front of Satya Nagar Kali Temple on Janpath, Bhubaneswar- 751022, Odisha, India.";

const QUICK_ACTIONS = [
  {
    label: "Helpline",
    value: "1929",
    hint: "Toll-free",
    href: "tel:1929",
  },
  {
    label: "WhatsApp",
    value: "8280282000",
    hint: "Message BMC",
    href: "https://wa.me/918280282000",
  },
  {
    label: "Grievance",
    value: "grievance@bmc.gov.in",
    hint: "Email desk",
    href: "mailto:grievance@bmc.gov.in",
  },
] as const;

const BMC_CHANNELS = [
  {
    label: "Info email",
    value: "info@bmc.gov.in",
    href: "mailto:info@bmc.gov.in",
  },
  {
    label: "Grievance email",
    value: "grievance@bmc.gov.in",
    href: "mailto:grievance@bmc.gov.in",
  },
  {
    label: "WhatsApp",
    value: "8280282000",
    href: "https://wa.me/918280282000",
  },
  {
    label: "Helpline",
    value: "1929",
    href: "tel:1929",
  },
  {
    label: "Website",
    value: "www.bmc.gov.in",
    href: "http://www.bmc.gov.in",
  },
] as const;

const BMC_OFFICERS = [
  {
    role: "Commissioner",
    value: "91-674-2431403 (O)",
    href: "tel:+916742431403",
  },
  {
    role: "Addl. Commissioner",
    value: "91-674-2431547 (O)",
    href: "tel:+916742431547",
  },
  {
    role: "OIC Grievance",
    value: "91-674-2431402 (O)",
    href: "tel:+916742431402",
  },
  {
    role: "Complaint diary",
    value: "At BMC Office",
    href: null,
  },
] as const;

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_ENDPOINT = "http://localhost:5000/api/contact";

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (!form.name.trim()) errors.name = "Enter your name.";
  if (!form.email.trim()) {
    errors.email = "Enter your email.";
  } else if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.subject.trim()) errors.subject = "Enter a subject.";
  if (!form.message.trim()) {
    errors.message = "Enter a message.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

const Contact = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormState, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState<keyof FormState | null>(
    null
  );

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        const fieldError = validate({ ...formData, [field]: value })[field];
        if (fieldError) next[field] = fieldError;
        else delete next[field];
        return next;
      });
    }
  };

  const markTouched = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => {
      const next = { ...prev };
      const fieldError = validate(formData)[field];
      if (fieldError) next[field] = fieldError;
      else delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });
    if (Object.keys(nextErrors).length > 0) {
      toast({
        title: "Check the form",
        description: "Fix the highlighted fields before sending.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      let data: { success?: boolean; error?: string } = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (res.ok && data.success) {
        toast({
          title: "Message sent",
          description:
            "Your message reached the contact service. A reply will use the email you provided.",
        });
        setFormData(INITIAL_FORM);
        setErrors({});
        setTouched({});
      } else {
        toast({
          title: "Message not sent",
          description:
            data.error ||
            "The contact service did not accept the message. Try again later or use a BMC channel below.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Message not sent",
        description:
          "Could not reach the contact service. Use BMC helpline 1929, WhatsApp, or email instead.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Intro */}
        <section className="border-b border-border" aria-labelledby="contact-heading">
          <div className="container mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Back to home
            </button>

            <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-muted-foreground">
                  Contact
                </p>
                <h1
                  id="contact-heading"
                  className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight"
                >
                  Reach BMC or write to CivicReport
                </h1>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  Tap a fast channel for municipal help, or send a platform
                  message with the form.
                </p>
              </div>
            </div>

            {/* Quick actions — interactive primary strip */}
            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {QUICK_ACTIONS.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target={action.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    action.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="contact-quick group relative overflow-hidden rounded-md border border-border bg-background px-5 py-5 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="absolute inset-y-0 left-0 w-0.5 origin-left scale-y-0 bg-primary transition-transform duration-200 group-hover:scale-y-100 group-focus-visible:scale-y-100" />
                  <span className="block text-xs font-medium text-muted-foreground">
                    {action.label}
                  </span>
                  <span className="mt-2 block text-lg font-medium tracking-tight text-foreground tabular-nums transition-colors group-hover:text-primary sm:text-xl">
                    {action.value}
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {action.hint}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Form + directory */}
        <section className="border-b border-border bg-muted/15">
          <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              {/* Form first — primary interactive surface */}
              <div className="order-1 lg:col-span-7 lg:order-1">
                <div className="contact-form-panel rounded-md border border-border bg-background p-6 sm:p-8 lg:sticky lg:top-24">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        CivicReport
                      </p>
                      <h2 className="mt-2 text-2xl font-medium tracking-tight text-foreground">
                        Send a message
                      </h2>
                    </div>
                    <span
                      className={cn(
                        "hidden text-xs tabular-nums text-muted-foreground sm:inline",
                        focusedField && "text-primary"
                      )}
                      aria-hidden={!focusedField}
                    >
                      {focusedField ? "Editing" : "Platform help"}
                    </span>
                  </div>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    For account or app questions. Municipal complaints are
                    better sent through helpline 1929, WhatsApp, or BMC email.
                  </p>

                  <form
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-5"
                    noValidate
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">Name</Label>
                        <Input
                          id="contact-name"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={formData.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => {
                            setFocusedField(null);
                            markTouched("name");
                          }}
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={cn(
                            "contact-field h-11 border-border bg-background shadow-none transition-[border-color,box-shadow] duration-150",
                            errors.name && "border-destructive"
                          )}
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            className="text-xs text-destructive"
                            role="alert"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          onFocus={() => setFocusedField("email")}
                          onBlur={() => {
                            setFocusedField(null);
                            markTouched("email");
                          }}
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={cn(
                            "contact-field h-11 border-border bg-background shadow-none transition-[border-color,box-shadow] duration-150",
                            errors.email && "border-destructive"
                          )}
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            className="text-xs text-destructive"
                            role="alert"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-subject">Subject</Label>
                      <Input
                        id="contact-subject"
                        name="subject"
                        placeholder="What is this about?"
                        value={formData.subject}
                        onChange={(e) => updateField("subject", e.target.value)}
                        onFocus={() => setFocusedField("subject")}
                        onBlur={() => {
                          setFocusedField(null);
                          markTouched("subject");
                        }}
                        aria-invalid={!!errors.subject}
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        className={cn(
                          "contact-field h-11 border-border bg-background shadow-none transition-[border-color,box-shadow] duration-150",
                          errors.subject && "border-destructive"
                        )}
                      />
                      {errors.subject ? (
                        <p
                          id="contact-subject-error"
                          className="text-xs text-destructive"
                          role="alert"
                        >
                          {errors.subject}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        name="message"
                        placeholder="Share the details we need to help"
                        value={formData.message}
                        onChange={(e) => updateField("message", e.target.value)}
                        onFocus={() => setFocusedField("message")}
                        onBlur={() => {
                          setFocusedField(null);
                          markTouched("message");
                        }}
                        rows={6}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className={cn(
                          "contact-field min-h-[9rem] resize-y border-border bg-background shadow-none transition-[border-color,box-shadow] duration-150",
                          errors.message && "border-destructive"
                        )}
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="text-xs text-destructive"
                          role="alert"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="h-11 w-full rounded-md bg-primary text-sm font-medium text-primary-foreground shadow-none transition-colors hover:bg-primary/90 sm:w-auto sm:px-8"
                    >
                      {isSubmitting ? "Sending…" : "Send message"}
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Delivery needs the local contact service on port 5000.
                    </p>
                  </form>
                </div>
              </div>

              {/* BMC directory */}
              <aside className="order-2 space-y-10 lg:col-span-5 lg:order-2">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Bhubaneswar Municipal Corporation
                  </p>
                  <h2 className="mt-2 text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                    Office & channels
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {BMC_ADDRESS}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-medium text-muted-foreground">
                    Direct channels
                  </h3>
                  <ul className="mt-3 divide-y divide-border border-y border-border">
                    {BMC_CHANNELS.map((channel) => (
                      <li key={channel.label}>
                        <a
                          href={channel.href}
                          target={
                            channel.href.startsWith("http")
                              ? "_blank"
                              : undefined
                          }
                          rel={
                            channel.href.startsWith("http")
                              ? "noopener noreferrer"
                              : undefined
                          }
                          className="contact-row group flex items-center justify-between gap-4 py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                        >
                          <span className="min-w-0">
                            <span className="block text-xs text-muted-foreground">
                              {channel.label}
                            </span>
                            <span className="mt-1 block truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                              {channel.value}
                            </span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                          >
                            →
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-medium text-muted-foreground">
                    Officers
                  </h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {BMC_OFFICERS.map((officer) => {
                      const inner = (
                        <>
                          <span className="block text-xs text-muted-foreground">
                            {officer.role}
                          </span>
                          <span className="mt-1.5 block text-sm font-medium tabular-nums text-foreground">
                            {officer.value}
                          </span>
                        </>
                      );

                      if (officer.href) {
                        return (
                          <li key={officer.role}>
                            <a
                              href={officer.href}
                              className="contact-officer block rounded-md border border-border bg-background px-4 py-4 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                              {inner}
                            </a>
                          </li>
                        );
                      }

                      return (
                        <li key={officer.role}>
                          <div className="rounded-md border border-border bg-background px-4 py-4">
                            {inner}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
