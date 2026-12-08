import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/lib/api";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { AuthFormShell, AuthFieldLabel } from "@/components/auth/AuthFormShell";

type FormState = {
  fullName: string;
  email: string;
  password: string;
};

type FormErrors = {
  [K in keyof FormState]?: string;
};

const initialForm: FormState = {
  fullName: "",
  email: "",
  password: "",
};

const inputClass =
  "h-11 rounded-lg border-border/80 bg-background shadow-none focus-visible:ring-1 focus-visible:ring-ring dark:border-[#292929] dark:bg-[#0A0A0A]";

const Signup: React.FC = () => {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ [K in keyof FormState]?: boolean }>(
    {}
  );
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const validators = {
    fullName: (v: string) =>
      !v.trim()
        ? "Full name is required"
        : !/^[A-Za-z ]+$/.test(v)
          ? "Only letters and spaces allowed"
          : "",
    email: (v: string) =>
      !v.trim()
        ? "Email is required"
        : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? "Enter a valid email"
          : "",
    password: (v: string) =>
      !v
        ? "Password is required"
        : v.length < 6
          ? "Password must be at least 6 characters"
          : "",
  };

  const validateAll = (): FormErrors => {
    const next: FormErrors = {};
    (Object.keys(form) as (keyof FormState)[]).forEach((key) => {
      const err = validators[key](form[key]);
      if (err) next[key] = err;
    });
    return next;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validators[name as keyof FormState](value),
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validators[name as keyof FormState](
        form[name as keyof FormState]
      ),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, password: true });
    const errs = validateAll();
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;

    setSubmitting(true);
    const { error } = await authApi.signup({
      email: form.email.trim(),
      password: form.password,
      fullName: form.fullName.trim(),
      role: "citizen",
    });

    if (error) {
      setErrors({ email: error });
      setSubmitting(false);
      return;
    }

    setSuccess(true);
    setSubmitting(false);
    setForm(initialForm);
    setTouched({});
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSuccess(false);
  };

  return (
    <AuthSplitLayout scrollForm>
      <AuthFormShell
        title="Create your account"
        description="Register as a citizen to report issues and follow progress in your community"
        footer={
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <button
              type="button"
              className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => navigate("/login")}
              disabled={submitting}
            >
              Sign in
            </button>
          </p>
        }
      >
        {success ? (
          <div className="space-y-4 py-4 text-center">
            <p className="text-base font-medium text-foreground">
              Registration successful
            </p>
            <p className="text-sm text-muted-foreground">
              Your citizen account is ready. Continue to your account or sign in
            </p>
            <Button
              className="h-11 w-full rounded-lg bg-[hsl(215_48%_26%)] text-white shadow-none hover:bg-[hsl(215_48%_22%)]"
              onClick={() => navigate("/account")}
            >
              Go to account
            </Button>
            <Button
              variant="ghost"
              className="w-full"
              onClick={handleReset}
            >
              Register another account
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            autoComplete="off"
            aria-busy={submitting}
          >
            <div>
              <AuthFieldLabel htmlFor="signup-fullName">
                Full name
              </AuthFieldLabel>
              <Input
                id="signup-fullName"
                name="fullName"
                type="text"
                placeholder="Your full name"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
                aria-invalid={!!errors.fullName}
                aria-describedby="signup-fullName-error"
                disabled={submitting}
                className={`${inputClass} ${
                  errors.fullName && touched.fullName
                    ? "border-destructive"
                    : ""
                }`}
              />
              <div
                id="signup-fullName-error"
                className="mt-1.5 min-h-[18px] text-xs text-destructive"
                aria-live="polite"
              >
                {touched.fullName && errors.fullName}
              </div>
            </div>

            <div>
              <AuthFieldLabel htmlFor="signup-email">Email</AuthFieldLabel>
              <Input
                id="signup-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby="signup-email-error"
                disabled={submitting}
                className={`${inputClass} ${
                  errors.email && touched.email ? "border-destructive" : ""
                }`}
              />
              <div
                id="signup-email-error"
                className="mt-1.5 min-h-[18px] text-xs text-destructive"
                aria-live="polite"
              >
                {touched.email && errors.email}
              </div>
            </div>

            <div>
              <AuthFieldLabel htmlFor="signup-password">Password</AuthFieldLabel>
              <div className="relative">
                <Input
                  id="signup-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  autoComplete="new-password"
                  aria-invalid={!!errors.password}
                  aria-describedby="signup-password-error"
                  disabled={submitting}
                  className={`${inputClass} pr-10 ${
                    errors.password && touched.password
                      ? "border-destructive"
                      : ""
                  }`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1.5 h-8 w-8 px-0 text-muted-foreground"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                  disabled={submitting}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.5} />
                  )}
                </Button>
              </div>
              <div
                id="signup-password-error"
                className="mt-1.5 min-h-[18px] text-xs text-destructive"
                aria-live="polite"
              >
                {touched.password && errors.password}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-1">
              <Button
                type="submit"
                className="h-11 w-full rounded-lg bg-[hsl(215_48%_26%)] text-white shadow-none hover:bg-[hsl(215_48%_22%)]"
                disabled={submitting}
              >
                {submitting ? "Creating account..." : "Create account"}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="h-10 w-full text-muted-foreground"
                onClick={handleReset}
                disabled={submitting}
              >
                Reset form
              </Button>
            </div>
          </form>
        )}
      </AuthFormShell>
    </AuthSplitLayout>
  );
};

export default Signup;
