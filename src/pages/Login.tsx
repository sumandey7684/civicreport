import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/lib/api";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { AuthFormShell, AuthFieldLabel } from "@/components/auth/AuthFormShell";

type SignupFormState = {
  fullName: string;
  email: string;
  password: string;
};

type SignupFormErrors = {
  [K in keyof SignupFormState]?: string;
};

const initialSignupForm: SignupFormState = {
  fullName: "",
  email: "",
  password: "",
};

const signupValidators = {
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

const inputClass =
  "h-11 rounded-lg border-border/80 bg-background shadow-none focus-visible:ring-1 focus-visible:ring-ring dark:border-[#292929] dark:bg-[#0A0A0A]";

const Login = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [signupForm, setSignupForm] =
    useState<SignupFormState>(initialSignupForm);
  const [signupErrors, setSignupErrors] = useState<SignupFormErrors>({});
  const [signupTouched, setSignupTouched] = useState<{
    [K in keyof SignupFormState]?: boolean;
  }>({});
  const [signupSubmitting, setSignupSubmitting] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);

  const validateSignupAll = (): SignupFormErrors => {
    const next: SignupFormErrors = {};
    (Object.keys(signupForm) as (keyof SignupFormState)[]).forEach((key) => {
      const err = signupValidators[key](signupForm[key]);
      if (err) next[key] = err;
    });
    return next;
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSignupForm((prev) => ({ ...prev, [name]: value }));
    setSignupTouched((prev) => ({ ...prev, [name]: true }));
    setSignupErrors((prev) => ({
      ...prev,
      [name]: signupValidators[name as keyof SignupFormState](value),
    }));
  };

  const handleSignupBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setSignupTouched((prev) => ({ ...prev, [name]: true }));
    setSignupErrors((prev) => ({
      ...prev,
      [name]: signupValidators[name as keyof SignupFormState](
        signupForm[name as keyof SignupFormState]
      ),
    }));
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupTouched({ fullName: true, email: true, password: true });
    const errs = validateSignupAll();
    setSignupErrors(errs);
    if (Object.values(errs).some(Boolean)) return;

    setSignupSubmitting(true);

    const { error } = await authApi.signup({
      email: signupForm.email,
      password: signupForm.password,
      fullName: signupForm.fullName,
      role: "citizen",
    });

    if (error) {
      setSignupErrors({ email: error });
      setSignupSubmitting(false);
      return;
    }

    setSignupSuccess(true);
    setSignupSubmitting(false);
    setSignupForm(initialSignupForm);
    setSignupTouched({});
    setTimeout(() => {
      window.location.href = "/verify-identity";
    }, 1500);
  };

  const authenticate = async (email: string, password: string) => {
    const { error } = await authApi.login(email, password);
    if (error) {
      throw new Error(error || "Invalid credentials");
    }
    return { success: true };
  };

  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      await authenticate(formData.email, formData.password);
      navigate("/account");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Login failed. Please try again");
      } else {
        setError("Login failed. Please try again");
      }
    } finally {
      setLoading(false);
    }
  };

  if (mode === "signup") {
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
                onClick={() => setMode("login")}
                disabled={signupSubmitting}
              >
                Sign in
              </button>
            </p>
          }
        >
          {signupSuccess ? (
            <div className="space-y-4 py-4 text-center">
              <p className="text-base font-medium text-foreground">
                Registration successful
              </p>
              <p className="text-sm text-muted-foreground">
                Continuing to identity verification
              </p>
              <Button
                className="h-11 w-full rounded-lg"
                onClick={() => {
                  setMode("login");
                  setSignupSuccess(false);
                }}
              >
                Go to login
              </Button>
            </div>
          ) : (
            <form
              onSubmit={handleSignupSubmit}
              className="space-y-5"
              autoComplete="off"
              aria-busy={signupSubmitting}
            >
              <div>
                <AuthFieldLabel htmlFor="fullName">Full name</AuthFieldLabel>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="Your full name"
                  value={signupForm.fullName}
                  onChange={handleSignupChange}
                  onBlur={handleSignupBlur}
                  autoComplete="name"
                  aria-invalid={!!signupErrors.fullName}
                  aria-describedby="fullName-error"
                  disabled={signupSubmitting}
                  className={`${inputClass} ${
                    signupErrors.fullName && signupTouched.fullName
                      ? "border-destructive"
                      : ""
                  }`}
                />
                <div
                  id="fullName-error"
                  className="mt-1.5 min-h-[18px] text-xs text-destructive"
                  aria-live="polite"
                >
                  {signupTouched.fullName && signupErrors.fullName}
                </div>
              </div>

              <div>
                <AuthFieldLabel htmlFor="email">Email</AuthFieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={signupForm.email}
                  onChange={handleSignupChange}
                  onBlur={handleSignupBlur}
                  autoComplete="email"
                  aria-invalid={!!signupErrors.email}
                  aria-describedby="email-error"
                  disabled={signupSubmitting}
                  className={`${inputClass} ${
                    signupErrors.email && signupTouched.email
                      ? "border-destructive"
                      : ""
                  }`}
                />
                <div
                  id="email-error"
                  className="mt-1.5 min-h-[18px] text-xs text-destructive"
                  aria-live="polite"
                >
                  {signupTouched.email && signupErrors.email}
                </div>
              </div>

              <div>
                <AuthFieldLabel htmlFor="password">Password</AuthFieldLabel>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showSignupPassword ? "text" : "password"}
                    placeholder="At least 6 characters"
                    value={signupForm.password}
                    onChange={handleSignupChange}
                    onBlur={handleSignupBlur}
                    autoComplete="new-password"
                    aria-invalid={!!signupErrors.password}
                    aria-describedby="password-error"
                    disabled={signupSubmitting}
                    className={`${inputClass} pr-10 ${
                      signupErrors.password && signupTouched.password
                        ? "border-destructive"
                        : ""
                    }`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    aria-label={
                      showSignupPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-1.5 top-1.5 h-8 w-8 px-0 text-muted-foreground"
                    onClick={() => setShowSignupPassword((v) => !v)}
                    tabIndex={-1}
                    disabled={signupSubmitting}
                  >
                    {showSignupPassword ? (
                      <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                    ) : (
                      <Eye className="h-4 w-4" strokeWidth={1.5} />
                    )}
                  </Button>
                </div>
                <div
                  id="password-error"
                  className="mt-1.5 min-h-[18px] text-xs text-destructive"
                  aria-live="polite"
                >
                  {signupTouched.password && signupErrors.password}
                </div>
              </div>

              <Button
                type="submit"
                className="h-11 w-full rounded-lg bg-[hsl(215_48%_26%)] text-white shadow-none hover:bg-[hsl(215_48%_22%)]"
                disabled={signupSubmitting}
              >
                {signupSubmitting ? "Creating account..." : "Create account"}
              </Button>
            </form>
          )}
        </AuthFormShell>
      </AuthSplitLayout>
    );
  }

  return (
    <AuthSplitLayout>
      <AuthFormShell
        title="Welcome back"
        description="Sign in to report civic issues and follow progress in your community"
        footer={
          <div className="space-y-3 text-center text-sm">
            <p className="text-muted-foreground">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setMode("signup")}
                disabled={loading}
              >
                Sign up
              </button>
            </p>
            <button
              type="button"
              className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              onClick={() => navigate("/reset-password")}
              disabled={loading}
            >
              Forgot password?
            </button>
          </div>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-5" aria-busy={loading}>
          <div>
            <AuthFieldLabel htmlFor="login-email">Email</AuthFieldLabel>
            <Input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  email: e.target.value,
                }))
              }
              required
              aria-label="Email"
              aria-invalid={!!error}
              disabled={loading}
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div>
            <AuthFieldLabel htmlFor="login-password">Password</AuthFieldLabel>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
                required
                aria-label="Password"
                aria-invalid={!!error}
                disabled={loading}
                autoComplete="current-password"
                className={`${inputClass} pr-10`}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-1.5 top-1.5 h-8 w-8 px-0 text-muted-foreground"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                disabled={loading}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Eye className="h-4 w-4" strokeWidth={1.5} />
                )}
              </Button>
            </div>
          </div>

          {error && (
            <div
              className="rounded-md border border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive"
              role="alert"
              tabIndex={-1}
            >
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="h-11 w-full rounded-lg bg-[hsl(215_48%_26%)] text-white shadow-none hover:bg-[hsl(215_48%_22%)]"
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </Button>
        </form>
      </AuthFormShell>
    </AuthSplitLayout>
  );
};

export default Login;
