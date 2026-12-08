import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authApi } from "@/lib/api";
import { motion, useReducedMotion } from "framer-motion";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";
import { AuthFormShell } from "@/components/auth/AuthFormShell";

// --- SIGNUP FORM TYPES & VALIDATORS ---
type FormState = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  aadhaar: string;
  password: string;
  confirmPassword: string;
};
type FormErrors = {
  [K in keyof FormState]?: string;
};
const initialForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  aadhaar: "",
  password: "",
  confirmPassword: "",
};

const signupValidators = {
  fullName: (v: string, _form?: FormState) =>
    !v.trim()
      ? "Full Name is required."
      : !/^[A-Za-z ]+$/.test(v)
      ? "Only alphabets and spaces allowed."
      : "",
  email: (v: string, _form?: FormState) =>
    !v.trim()
      ? "Email is required."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? "Invalid email address."
      : "",
  phone: (v: string, _form?: FormState) =>
    !v.trim()
      ? "Phone number is required."
      : !/^\d{10}$/.test(v.replace(/\D/g, ""))
      ? "Enter a valid 10-digit phone number."
      : "",
  address: (v: string, _form?: FormState) =>
    !v.trim() ? "Residential address is required." : "",
  aadhaar: (v: string, _form?: FormState) =>
    !v.trim()
      ? "Aadhaar number is required."
      : !/^\d{12}$/.test(v.replace(/\D/g, ""))
      ? "Aadhaar must be exactly 12 digits."
      : "",
  password: (v: string, _form?: FormState) =>
    !v
      ? "Password is required."
      : v.length < 6
      ? "Password must be at least 6 characters."
      : "",
  confirmPassword: (v: string, form: FormState) =>
    v !== form.password ? "Passwords do not match." : "",
};

// --- MAIN COMPONENT ---
const Login = () => {
  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // --- SIGNUP FORM STATE ---
  const [signupForm, setSignupForm] = useState<FormState>(initialForm);
  const [signupErrors, setSignupErrors] = useState<FormErrors>({});
  const [signupTouched, setSignupTouched] = useState<{
    [K in keyof FormState]?: boolean;
  }>({});
  const [signupSubmitting, setSignupSubmitting] = useState(false);
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [aadhaarMasked, setAadhaarMasked] = useState(false);
  const aadhaarInputRef = useRef<HTMLInputElement>(null);

  // --- SIGNUP VALIDATION ---
  const validateSignupAll = (): FormErrors => {
    const newErrors: FormErrors = {};
    (Object.keys(signupForm) as (keyof FormState)[]).forEach((key) => {
      if (key === "confirmPassword" && !signupForm.password) return;
      const err = signupValidators[key](signupForm[key], signupForm);
      if (err) newErrors[key] = err;
    });
    return newErrors;
  };
  const isSignupValid = () => {
    const errs = validateSignupAll();
    return Object.values(errs).every((v) => !v);
  };
  const handleSignupChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    let val = value;
    if (name === "phone") {
      val = val.replace(/\D/g, "").slice(0, 10);
      if (val.length > 3 && val.length <= 6)
        val = `${val.slice(0, 3)}-${val.slice(3)}`;
      else if (val.length > 6)
        val = `${val.slice(0, 3)}-${val.slice(3, 6)}-${val.slice(6)}`;
    }
    if (name === "aadhaar") {
      val = val.replace(/\D/g, "").slice(0, 12);
      setAadhaarMasked(false);
    }
    setSignupForm((prev) => ({ ...prev, [name]: val }));
    setSignupTouched((prev) => ({ ...prev, [name]: true }));
    setSignupErrors((prev) => ({
      ...prev,
      [name]: signupValidators[name as keyof FormState](val, {
        ...signupForm,
        [name]: val,
      }),
    }));
  };
  const handleSignupBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name } = e.target;
    setSignupTouched((prev) => ({ ...prev, [name]: true }));
    setSignupErrors((prev) => ({
      ...prev,
      [name]: signupValidators[name as keyof FormState](
        signupForm[name as keyof FormState],
        signupForm
      ),
    }));
    <textarea
      id="address"
      name="address"
      placeholder="Enter your address"
      value={signupForm.address}
      onChange={handleSignupChange}
      onBlur={handleSignupBlur}
      autoComplete="street-address"
      aria-invalid={!!signupErrors.address}
      aria-describedby="address-error"
      disabled={signupSubmitting}
      className={`transition-all w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        signupErrors.address && signupTouched.address
          ? "border-red-500 focus:ring-red-400"
          : ""
      }`}
      rows={2}
      style={{ resize: "vertical" }}
    />;
    setAadhaarMasked(false);
    aadhaarInputRef.current?.blur();
  };
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSignupTouched({
      fullName: true,
      email: true,
      phone: true,
      address: true,
      aadhaar: true,
      password: true,
      confirmPassword: true,
    });
    const errs = validateSignupAll();
    setSignupErrors(errs);
    if (Object.values(errs).some((v) => v)) return;
    setSignupSubmitting(true);

    const { data, error } = await authApi.signup({
      email: signupForm.email,
      password: signupForm.password,
      fullName: signupForm.fullName,
      phone: signupForm.phone.replace(/\D/g, ""),
      address: signupForm.address,
      aadhaar: signupForm.aadhaar,
    });

    if (error) {
      setSignupErrors({ email: error });
      setSignupSubmitting(false);
      return;
    }

    setSignupSuccess(true);
    setSignupSubmitting(false);
    setSignupForm(initialForm);
    setSignupTouched({});
    setAadhaarMasked(false);
    // Redirect to identity verification after signup
    setTimeout(() => {
      window.location.href = "/verify-identity";
    }, 1500);
  };

  // Authentication function using Neon backend
  const authenticate = async (email: string, password: string) => {
    const { error } = await authApi.login(email, password);
    if (error) {
      throw new Error(error || "Invalid credentials");
    }
    return { success: true };
  };

  const validateEmail = (email: string) => {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateEmail(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setLoading(true);
    try {
      await authenticate(formData.email, formData.password);
      navigate("/account");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Login failed. Please try again.");
      } else {
        setError("Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  // -------- SIGNUP FORM (embedded mode — behavior preserved) --------
  if (mode === "signup") {
    return (
      <AuthSplitLayout>
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
          className="mx-auto w-full max-w-lg"
        >
          <div className="rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
            <div className="mb-6 space-y-1 text-center sm:text-left">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Sign Up
              </h1>
              <p className="text-sm text-muted-foreground">
                Create your CivicReport account
              </p>
            </div>

            {signupSuccess ? (
              <div className="py-8 text-center">
                <div className="mb-2 text-2xl font-semibold text-secondary">
                  Registration Successful!
                </div>
                <div className="mb-4 text-muted-foreground">
                  You can now log in to your account.
                </div>
                <Button
                  className="w-full"
                  onClick={() => {
                    setMode("login");
                    setSignupSuccess(false);
                  }}
                >
                  Go to Login
                </Button>
                <Button
                  variant="ghost"
                  className="mt-2 w-full"
                  onClick={() => {
                    setSignupForm(initialForm);
                    setSignupErrors({});
                    setSignupTouched({});
                    setSignupSuccess(false);
                    setAadhaarMasked(false);
                    aadhaarInputRef.current?.blur();
                  }}
                >
                  Register another account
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
                  <label
                    htmlFor="fullName"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Full Name
                  </label>
                  <Input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={signupForm.fullName}
                    onChange={handleSignupChange}
                    onBlur={handleSignupBlur}
                    autoComplete="name"
                    aria-invalid={!!signupErrors.fullName}
                    aria-describedby="fullName-error"
                    disabled={signupSubmitting}
                    className={`transition-all ${
                      signupErrors.fullName && signupTouched.fullName
                        ? "border-red-500 focus:ring-red-400"
                        : ""
                    }`}
                  />
                  <div
                    id="fullName-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.fullName && signupErrors.fullName}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={signupForm.email}
                    onChange={handleSignupChange}
                    onBlur={handleSignupBlur}
                    autoComplete="email"
                    aria-invalid={!!signupErrors.email}
                    aria-describedby="email-error"
                    disabled={signupSubmitting}
                    className={`transition-all ${
                      signupErrors.email && signupTouched.email
                        ? "border-red-500 focus:ring-red-400"
                        : ""
                    }`}
                  />
                  <div
                    id="email-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.email && signupErrors.email}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Phone Number
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="e.g. 987-654-3210"
                    value={signupForm.phone}
                    onChange={handleSignupChange}
                    onBlur={handleSignupBlur}
                    autoComplete="tel"
                    aria-invalid={!!signupErrors.phone}
                    aria-describedby="phone-error"
                    disabled={signupSubmitting}
                    inputMode="numeric"
                    pattern="\d{3}-\d{3}-\d{4}"
                    className={`transition-all ${
                      signupErrors.phone && signupTouched.phone
                        ? "border-red-500 focus:ring-red-400"
                        : ""
                    }`}
                  />
                  <div
                    id="phone-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.phone && signupErrors.phone}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="address"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Residential Address
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    placeholder="Enter your address"
                    value={signupForm.address}
                    onChange={handleSignupChange}
                    onBlur={handleSignupBlur}
                    autoComplete="street-address"
                    aria-invalid={!!signupErrors.address}
                    aria-describedby="address-error"
                    disabled={signupSubmitting}
                    className={`w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
                      signupErrors.address && signupTouched.address
                        ? "border-red-500 focus:ring-red-400"
                        : ""
                    }`}
                    rows={2}
                    style={{ resize: "vertical" }}
                  />
                  <div
                    id="address-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.address && signupErrors.address}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="aadhaar"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Aadhaar Card Number
                  </label>
                  <Input
                    id="aadhaar"
                    name="aadhaar"
                    type={aadhaarMasked ? "password" : "text"}
                    placeholder="12-digit Aadhaar number"
                    value={
                      !signupForm.aadhaar
                        ? ""
                        : aadhaarMasked
                        ? "*".repeat(signupForm.aadhaar.length - 4) +
                          signupForm.aadhaar.slice(-4)
                        : signupForm.aadhaar
                    }
                    onChange={handleSignupChange}
                    onBlur={() => {
                      setSignupTouched((prev) => ({
                        ...prev,
                        aadhaar: true,
                      }));
                      setAadhaarMasked(true);
                    }}
                    onFocus={() => setAadhaarMasked(false)}
                    autoComplete="off"
                    aria-invalid={!!signupErrors.aadhaar}
                    aria-describedby="aadhaar-error"
                    disabled={signupSubmitting}
                    inputMode="numeric"
                    pattern="\d{12}"
                    ref={aadhaarInputRef}
                    className={`tracking-widest transition-all ${
                      signupErrors.aadhaar && signupTouched.aadhaar
                        ? "border-red-500 focus:ring-red-400"
                        : ""
                    }`}
                    maxLength={12}
                  />
                  <div
                    id="aadhaar-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.aadhaar && signupErrors.aadhaar}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="password"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Create a password"
                      value={signupForm.password}
                      onChange={handleSignupChange}
                      onBlur={handleSignupBlur}
                      autoComplete="new-password"
                      aria-invalid={!!signupErrors.password}
                      aria-describedby="password-error"
                      disabled={signupSubmitting}
                      className={`pr-10 transition-all ${
                        signupErrors.password && signupTouched.password
                          ? "border-red-500 focus:ring-red-400"
                          : ""
                      }`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-2 h-6"
                      onClick={() => setShowPassword((v) => !v)}
                      tabIndex={-1}
                      disabled={signupSubmitting}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-1 block text-sm font-medium text-foreground"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      placeholder="Re-enter your password"
                      value={signupForm.confirmPassword}
                      onChange={handleSignupChange}
                      onBlur={handleSignupBlur}
                      autoComplete="new-password"
                      aria-invalid={!!signupErrors.confirmPassword}
                      aria-describedby="confirmPassword-error"
                      disabled={signupSubmitting}
                      className={`pr-10 transition-all ${
                        signupErrors.confirmPassword &&
                        signupTouched.confirmPassword
                          ? "border-red-500 focus:ring-red-400"
                          : ""
                      }`}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      aria-label={
                        showConfirm ? "Hide password" : "Show password"
                      }
                      className="absolute right-2 top-2 h-6"
                      onClick={() => setShowConfirm((v) => !v)}
                      tabIndex={-1}
                      disabled={signupSubmitting}
                    >
                      {showConfirm ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                  <div
                    id="confirmPassword-error"
                    className="mt-1 min-h-[18px] text-xs text-red-600 transition-all"
                    aria-live="polite"
                  >
                    {signupTouched.confirmPassword &&
                      signupErrors.confirmPassword}
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-2">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={signupSubmitting || !isSignupValid()}
                    aria-disabled={signupSubmitting || !isSignupValid()}
                  >
                    {signupSubmitting ? "Registering..." : "Sign Up"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={() => {
                      setSignupForm(initialForm);
                      setSignupErrors({});
                      setSignupTouched({});
                      setSignupSuccess(false);
                      setAadhaarMasked(false);
                      aadhaarInputRef.current?.blur();
                    }}
                    disabled={signupSubmitting}
                  >
                    Reset Form
                  </Button>
                </div>
                <div className="mt-3 text-center">
                  <span className="text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <button
                      type="button"
                      className="font-medium text-primary hover:underline"
                      onClick={() => setMode("login")}
                      disabled={signupSubmitting}
                    >
                      Login
                    </button>
                  </span>
                </div>
              </form>
            )}
          </div>
          <Button
            variant="outline"
            className="mt-6 w-full"
            onClick={() => navigate("/")}
            aria-label="Back to Home"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </motion.div>
      </AuthSplitLayout>
    );
  }

  // -------- LOGIN FORM --------
  return (
    <AuthSplitLayout>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.35, ease: "easeOut" }}
      >
        <AuthFormShell
          title="Welcome back"
          description="Sign in to your CivicReport citizen account to report issues and track progress."
          footer={
            <div className="space-y-3 text-center text-sm">
              <p className="text-muted-foreground">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  className="font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  onClick={() => setMode("signup")}
                  disabled={loading}
                >
                  Sign up here
                </button>
              </p>
              <button
                type="button"
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => navigate("/reset-password")}
                disabled={loading}
              >
                Forgot your password?
              </button>
            </div>
          }
        >
          <form onSubmit={handleSubmit} className="space-y-5" aria-busy={loading}>
            <div className="space-y-2">
              <label
                htmlFor="login-email"
                className="text-sm font-medium text-foreground"
              >
                Email
              </label>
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
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="login-password"
                className="text-sm font-medium text-foreground"
              >
                Password
              </label>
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
                  className="h-11 pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1.5 top-1.5 h-8 w-8 px-0"
                  onClick={() => setShowPassword(!showPassword)}
                  tabIndex={-1}
                  disabled={loading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {error && (
              <div
                className="rounded-md border border-destructive/25 bg-destructive/5 px-3 py-2 text-center text-sm text-destructive"
                role="alert"
                tabIndex={-1}
              >
                {error}
              </div>
            )}

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
              <Button type="submit" className="h-11 w-full" disabled={loading}>
                {loading ? "Signing In..." : "Sign In"}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="h-11 w-full"
                onClick={() => navigate("/account")}
                disabled={loading}
              >
                Account
              </Button>
            </div>
          </form>
        </AuthFormShell>
      </motion.div>
    </AuthSplitLayout>
  );
};

export default Login;
