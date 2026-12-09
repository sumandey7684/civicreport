import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, Mic, User, FilePlus2, Map, Info, Mail } from "lucide-react";
import { NotificationDropdown } from "@/components/Notifications/NotificationDropdown";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { getToken, authApi } from "@/lib/api";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { LiquidGlassSurface } from "./LiquidGlassSurface";
import "./Header.css";

const FAQs = [
  {
    q: /hello|hi|hey/i,
    a: "Hi! I'm Civic. I can help you report issues, find the map, and answer questions about this app.",
  },
  {
    q: /report|issue|complaint/i,
    a: "To report an issue, go to Report Issue, fill details, attach a photo, and submit. You'll get updates in your dashboard.",
  },
  {
    q: /map|explore/i,
    a: "Open Map Explorer to view reported issues on the map and filter by category or status.",
  },
  {
    q: /login|sign ?in/i,
    a: "Use Login to access your account. New users can sign up from the Signup page.",
  },
  {
    q: /privacy|data/i,
    a: "We respect your privacy. Read our Privacy Policy page for details on data usage and storage.",
  },
  {
    q: /contact|support|help/i,
    a: "You can reach the team via the Contact page. Provide a brief description and your email.",
  },
  {
    q: /categories|types|what can i report/i,
    a: "You can report roads, streetlights, garbage, drainage, buildings, and other civic infrastructure issues.",
  },
  {
    q: /photo|image|picture|upload/i,
    a: "Please upload clear images (JPEG/PNG/WebP). Avoid photos with faces for privacy. Max size is shown on the form.",
  },
  {
    q: /dashboard|account|my reports/i,
    a: "Open your Account or Dashboard to track the civic issues you have submitted.",
  },
];

function answerFromKnowledgeBase(message: string): string {
  for (const item of FAQs) {
    if (item.q.test(message)) return item.a;
  }
  return "I'm Civic. Tell me what you need help with: reporting an issue, using the map, logging in, or privacy/contact info.";
}

/** Flat civic mark — map pin over a block; no gradient tile. */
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

function isRouteActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export const Header = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getToken();
      if (!token) {
        setIsLoggedIn(false);
        setUserName(null);
        return;
      }
      const { data, error } = await authApi.me();
      if (!error && data?.user) {
        setIsLoggedIn(true);
        setUserName(
          data.profile?.name || data.user.email?.split("@")[0] || "User"
        );
      } else {
        setIsLoggedIn(false);
        setUserName(null);
      }
    };
    checkAuth();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === "civic_auth_token") checkAuth();
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Speech recognition is not supported in this browser. Please use a modern browser like Google Chrome."
      );
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = window.navigator.language || "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        const answer = answerFromKnowledgeBase(transcript);

        alert(`You said: "${transcript}"\n\nAnswer: ${answer}`);

        if ("speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(answer);
          window.speechSynthesis.speak(utterance);
        }
      };

      recognition.onerror = (event: any) => {
        setIsListening(false);
        console.error("Speech Recognition Error:", event.error);

        let message = "Error occurred in speech recognition: " + event.error;
        if (event.error === "network") {
          message =
            "Network error. The speech service is unreachable. Please check your internet connection and try again.";
        } else if (event.error === "not-allowed") {
          message =
            "Microphone access denied. Please allow microphone permissions in your browser.";
        } else if (event.error === "no-speech") {
          return;
        }

        alert(message);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error("Error starting speech recognition:", err);
      setIsListening(false);
    }
  };

  const navItems = [
    { href: "/report", label: t("header.reportIssue"), icon: FilePlus2 },
    { href: "/map", label: t("header.mapExplorer"), icon: Map },
    { href: "/about", label: t("header.about"), icon: Info },
    { href: "/contact", label: t("header.contact"), icon: Mail },
  ] as const;

  const goAuth = () => {
    navigate(isLoggedIn ? "/account" : "/login");
    setIsMobileMenuOpen(false);
  };

  const isAccountActive =
    isRouteActive(location.pathname, "/account") ||
    isRouteActive(location.pathname, "/settings");

  return (
    <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <LiquidGlassSurface
        className={cn(
          "pointer-events-auto mx-auto flex h-[52px] w-full max-w-6xl items-center justify-between gap-2 rounded-full px-2.5 pl-4 sm:h-14 sm:gap-3 sm:px-3 sm:pl-5",
          isScrolled && "is-scrolled"
        )}
      >
        {/* Brand */}
        <Link
          to="/"
          aria-current={location.pathname === "/" ? "page" : undefined}
          className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-full py-1 pr-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <CivicWordmarkMark />
          <span className="truncate font-heading text-[15px] font-medium tracking-tight text-foreground">
            {t("header.brand")}
          </span>
        </Link>

        {/* Primary navigation (tablet & desktop) */}
        <nav
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
          aria-label="Primary"
        >
          {navItems.map((item) => {
            const active = isRouteActive(location.pathname, item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "type-nav whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:px-3.5",
                  active
                    ? "bg-primary/[0.10] text-primary dark:bg-primary/[0.18]"
                    : "text-muted-foreground hover:bg-foreground/[0.045] hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex shrink-0 items-center gap-1">
          {/* Full utilities on lg+ */}
          <div className="hidden items-center gap-1 lg:flex">
            <NotificationDropdown />
            <ThemeToggle />
            <LanguageSwitcher />
            <Button
              variant="ghost"
              size="icon"
              onClick={startListening}
              title={isListening ? "Listening..." : t("header.askCivic")}
              aria-label={isListening ? "Listening..." : t("header.askCivic")}
              aria-pressed={isListening}
              className={cn(
                "relative h-8 w-8 rounded-full transition-[color,background-color,transform] duration-150 active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100",
                isListening
                  ? "bg-destructive/[0.12] text-destructive ring-1 ring-destructive/30 hover:bg-destructive/[0.16] hover:text-destructive dark:bg-destructive/20 dark:ring-destructive/40"
                  : "text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
              )}
            >
              <Mic className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {isListening && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-destructive"
                />
              )}
            </Button>
          </div>

          {/* Compact utility on mobile & tablet (<lg) */}
          <div className="flex items-center lg:hidden">
            <ThemeToggle />
          </div>

          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-border/80 md:inline-block"
          />

          {/* Auth CTA (tablet & desktop) */}
          {isLoggedIn ? (
            <Button
              variant="ghost"
              className={cn(
                "hidden h-9 gap-2 rounded-full px-3 text-sm font-medium text-foreground hover:bg-foreground/[0.06] md:inline-flex",
                isAccountActive && "bg-primary/[0.10] text-primary dark:bg-primary/[0.18]"
              )}
              onClick={goAuth}
            >
              <User className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="max-w-[8rem] truncate">
                {userName || t("header.myAccount")}
              </span>
            </Button>
          ) : (
            <Button
              className="hidden h-9 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90 md:inline-flex"
              onClick={goAuth}
            >
              {t("header.login")}
            </Button>
          )}

          {/* Sheet trigger (<lg: holds secondary utilities on tablet, full nav on mobile) */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-foreground transition-[color,background-color,transform] duration-150 hover:bg-foreground/[0.06] active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100 lg:hidden"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                <Menu className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[calc(100vw-1.5rem)] max-w-[340px] flex-col gap-0 border-l border-black/[0.08] bg-white/[0.94] p-0 shadow-[0_16px_44px_-12px_rgba(0,0,0,0.16)] backdrop-blur-xl data-[state=closed]:duration-150 data-[state=open]:duration-200 motion-reduce:transition-none motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none dark:border-white/[0.11] dark:bg-[#0a0a0a]/[0.94] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.85)] [&>button]:right-4 [&>button]:top-3.5 [&>button]:flex [&>button]:h-8 [&>button]:w-8 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:text-muted-foreground [&>button]:opacity-100 [&>button]:transition-[color,background-color,transform] [&>button]:duration-150 [&>button:active]:scale-[0.95] [&>button:hover]:bg-foreground/[0.06] [&>button:hover]:text-foreground [&>button]:motion-reduce:transition-none"
            >
              <SheetHeader className="border-b border-black/[0.06] px-5 py-4 pr-14 text-left dark:border-white/[0.08]">
                <SheetTitle className="text-[15px] font-medium">
                  <Link
                    to="/"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="inline-flex items-center gap-2.5 rounded-full py-0.5 pr-1 font-heading tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <CivicWordmarkMark />
                    <span>{t("header.brand")}</span>
                  </Link>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Primary navigation, preferences, and account access
                </SheetDescription>
              </SheetHeader>

              <div className="flex flex-1 flex-col overflow-y-auto px-4 py-4">
                <p className="px-3 pb-2 text-xs font-medium text-muted-foreground">
                  Navigation
                </p>
                <nav
                  className="flex flex-col gap-1"
                  aria-label="Mobile"
                >
                  {navItems.map((item) => {
                    const active = isRouteActive(location.pathname, item.href);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        to={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                          active
                            ? "bg-primary/[0.10] text-primary dark:bg-primary/[0.18]"
                            : "text-foreground/85 hover:bg-foreground/[0.045] hover:text-foreground"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon
                            className={cn(
                              "h-4 w-4 shrink-0",
                              active ? "text-primary" : "text-muted-foreground"
                            )}
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {active && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-5 border-t border-black/[0.06] pt-5 dark:border-white/[0.08]">
                  <p className="px-3 pb-2.5 text-xs font-medium text-muted-foreground">
                    Controls
                  </p>
                  <div className="flex items-center justify-between gap-2 rounded-2xl border border-black/[0.07] bg-foreground/[0.025] px-3 py-2 dark:border-white/[0.09] dark:bg-white/[0.03]">
                    <div className="flex items-center gap-1">
                      <ThemeToggle />
                      <LanguageSwitcher />
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                          "relative h-8 w-8 rounded-full transition-[color,background-color,transform] duration-150 active:scale-[0.95] motion-reduce:transition-none motion-reduce:active:scale-100",
                          isListening
                            ? "bg-destructive/[0.12] text-destructive ring-1 ring-destructive/30 hover:bg-destructive/[0.16] hover:text-destructive dark:bg-destructive/20 dark:ring-destructive/40"
                            : "text-muted-foreground hover:bg-foreground/[0.06] hover:text-foreground"
                        )}
                        onClick={startListening}
                        title={isListening ? "Listening..." : t("header.askCivic")}
                        aria-label={isListening ? "Listening..." : t("header.askCivic")}
                        aria-pressed={isListening}
                      >
                        <Mic className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        {isListening && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-destructive"
                          />
                        )}
                      </Button>
                      <NotificationDropdown />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-auto border-t border-black/[0.06] px-4 py-4 dark:border-white/[0.08]">
                <Button
                  className={cn(
                    "h-11 w-full rounded-full text-sm font-medium shadow-none transition-[background-color,transform] duration-150 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                    isLoggedIn && isAccountActive
                      ? "bg-primary/[0.12] text-primary hover:bg-primary/[0.18] dark:bg-primary/20"
                      : "bg-primary text-primary-foreground hover:bg-primary/90"
                  )}
                  onClick={goAuth}
                >
                  {isLoggedIn && (
                    <User
                      className="mr-2 h-4 w-4"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  )}
                  <span className="truncate">
                    {isLoggedIn
                      ? userName || t("header.myAccount")
                      : t("header.login")}
                  </span>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </LiquidGlassSurface>
    </header>
  );
};
