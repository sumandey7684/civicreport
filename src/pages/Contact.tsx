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

/** Contact methods already published in the site Footer — not invented here. */
const CONTACT_METHODS = [
  {
    label: "Email",
    value: "support@civicreport.gov.in",
    href: "mailto:support@civicreport.gov.in",
  },
  {
    label: "Phone",
    value: "+91 77352 48493",
    href: "tel:+917735248493",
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
            "The contact service did not accept the message. Try again later or use email.",
          variant: "destructive",
        });
      }
    } catch {
      toast({
        title: "Message not sent",
        description:
          "Could not reach the contact service. Use the email or phone listed on this page, or try again when the service is available.",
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
              {/* Intro + verified contact methods */}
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
                  Questions about reporting, the map, or your account can go
                  here. Use the form when the contact service is running, or
                  reach the project through the details below.
                </p>

                <dl className="mt-10 divide-y divide-border border-y border-border">
                  {CONTACT_METHODS.map((method) => (
                    <div
                      key={method.label}
                      className="grid gap-1 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <dt className="text-sm text-muted-foreground sm:col-span-3">
                        {method.label}
                      </dt>
                      <dd className="sm:col-span-9">
                        <a
                          href={method.href}
                          className="text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {method.value}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                  CivicReport is an academic civic-tech project. The contacts
                  above are project support channels, not a government office
                  desk.
                </p>
              </div>

              {/* Form */}
              <div className="lg:col-span-7">
                <div className="rounded-md border border-border bg-background p-5 sm:p-8">
                  <h2 className="text-lg font-medium tracking-tight text-foreground">
                    Send a message
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Messages are delivered only when the contact service accepts
                    them. If sending fails, use email or phone instead.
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
