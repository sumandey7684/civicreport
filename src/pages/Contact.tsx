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

/** Official BMC contacts supplied for this page — not invented. */
const BMC_ADDRESS =
  "Bhubaneswar Municipal Corporation, BMC - ICOMC Tower, Unit-IX, In front of Satya Nagar Kali Temple on Janpath, Bhubaneswar- 751022, Odisha, India.";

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

/** Existing contact API on the Express server (port 5000). */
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
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>(
    {}
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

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
          "Could not reach the contact service. Use the BMC email, helpline, or WhatsApp listed on this page.",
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
        <section
          className="border-b border-border"
          aria-labelledby="contact-heading"
        >
          <div className="container mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Back to home
            </button>

            <div className="mt-6 grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-muted-foreground">
                  Contact
                </p>
                <h1
                  id="contact-heading"
                  className="mt-3 max-w-md text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
                >
                  Contact us
                </h1>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
                  Use the form for CivicReport platform questions. For municipal
                  grievances and civic services in Bhubaneswar, use the official
                  BMC channels listed below.
                </p>

                <div className="mt-10 space-y-8">
                  <div>
                    <h2 className="text-xs font-medium text-muted-foreground">
                      Bhubaneswar Municipal Corporation
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-foreground">
                      {BMC_ADDRESS}
                    </p>
                  </div>

                  <dl className="divide-y divide-border border-y border-border">
                    {BMC_CHANNELS.map((channel) => (
                      <div
                        key={channel.label}
                        className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                      >
                        <dt className="text-sm text-muted-foreground sm:col-span-4">
                          {channel.label}
                        </dt>
                        <dd className="sm:col-span-8">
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
                            className="text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {channel.value}
                          </a>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div>
                    <h2 className="text-xs font-medium text-muted-foreground">
                      Officers
                    </h2>
                    <dl className="mt-3 divide-y divide-border border-y border-border">
                      {BMC_OFFICERS.map((officer) => (
                        <div
                          key={officer.role}
                          className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                        >
                          <dt className="text-sm text-muted-foreground sm:col-span-5">
                            {officer.role}
                          </dt>
                          <dd className="sm:col-span-7">
                            {officer.href ? (
                              <a
                                href={officer.href}
                                className="text-sm font-medium tabular-nums text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                {officer.value}
                              </a>
                            ) : (
                              <span className="text-sm text-foreground">
                                {officer.value}
                              </span>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-md border border-border bg-background p-5 sm:p-8">
                  <h2 className="text-lg font-medium tracking-tight text-foreground">
                    Send a message
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    For CivicReport account or platform help. Municipal
                    complaints are better directed to BMC email, helpline 1929,
                    or WhatsApp. Messages here are delivered only when the
                    contact service accepts them.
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
                          onBlur={() => markTouched("name")}
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className={cn(
                            "h-10 border-border bg-background shadow-none",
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
                          onBlur={() => markTouched("email")}
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className={cn(
                            "h-10 border-border bg-background shadow-none",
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
                        onBlur={() => markTouched("subject")}
                        aria-invalid={!!errors.subject}
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        className={cn(
                          "h-10 border-border bg-background shadow-none",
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
                        onBlur={() => markTouched("message")}
                        rows={6}
                        aria-invalid={!!errors.message}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className={cn(
                          "resize-y border-border bg-background shadow-none",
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

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90"
                      >
                        {isSubmitting ? "Sending…" : "Send message"}
                      </Button>
                      <p className="text-xs text-muted-foreground sm:max-w-xs sm:text-right">
                        Requires the local contact service on port 5000.
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
