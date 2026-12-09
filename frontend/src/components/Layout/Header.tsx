import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, Mic, User } from "lucide-react";
import { NotificationDropdown } from "@/components/Notifications/NotificationDropdown";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { getToken, authApi } from "@/lib/api";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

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

export const Header = () => {
  const { t } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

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
    { href: "/report", label: t("header.reportIssue") },
    { href: "/map", label: t("header.mapExplorer") },
    { href: "/about", label: t("header.about") },
    { href: "/contact", label: t("header.contact") },
  ] as const;

  const navLinkClass =
    "type-nav whitespace-nowrap text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const goAuth = () => {
    window.location.href = isLoggedIn ? "/account" : "/login";
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center gap-4 sm:h-16 sm:gap-6">
          <a
            href="/"
            className="flex min-w-0 shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <CivicWordmarkMark />
            <span className="truncate font-heading text-[15px] font-medium tracking-tight text-foreground">
              {t("header.brand")}
            </span>
          </a>

          <nav
            className="ml-2 hidden items-center gap-6 md:flex lg:gap-8"
            aria-label="Primary"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className={navLinkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-1">
            <div className="hidden items-center gap-1 sm:flex">
              <NotificationDropdown />
              <ThemeToggle />
              <LanguageSwitcher />
              <Button
                variant="ghost"
                size="icon"
                onClick={startListening}
                title={isListening ? "Listening..." : t("header.askCivic")}
                aria-label={t("header.askCivic")}
                aria-pressed={isListening}
                className={cn(
                  "h-9 w-9 text-muted-foreground hover:text-foreground",
                  isListening && "text-destructive hover:text-destructive"
                )}
              >
                <Mic className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </div>

            <div className="flex items-center gap-1 sm:hidden">
              <ThemeToggle />
            </div>

            {isLoggedIn ? (
              <Button
                variant="ghost"
                className="hidden h-9 gap-2 px-2.5 text-sm font-medium text-foreground sm:inline-flex"
                onClick={goAuth}
              >
                <User className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <span className="max-w-[8rem] truncate">
                  {userName || t("header.myAccount")}
                </span>
              </Button>
            ) : (
              <Button
                className="hidden h-9 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90 sm:inline-flex"
                onClick={goAuth}
              >
                {t("header.login")}
              </Button>
            )}

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 md:hidden"
                  aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
                >
                  <Menu className="h-5 w-5" strokeWidth={1.5} />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="flex w-full flex-col gap-0 border-border bg-background p-0 sm:max-w-sm"
              >
                <SheetHeader className="border-b border-border px-6 py-5 text-left">
                  <SheetTitle className="flex items-center gap-2.5 text-base font-medium">
                    <CivicWordmarkMark />
                    {t("header.brand")}
                  </SheetTitle>
                </SheetHeader>

                <nav
                  className="flex flex-1 flex-col gap-1 px-3 py-4"
                  aria-label="Mobile"
                >
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-auto space-y-4 border-t border-border px-4 py-5">
                  <div className="flex items-center gap-2">
                    <NotificationDropdown />
                    <LanguageSwitcher />
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-9 w-9 text-muted-foreground",
                        isListening && "text-destructive"
                      )}
                      onClick={startListening}
                      aria-label={t("header.askCivic")}
                      aria-pressed={isListening}
                    >
                      <Mic className="h-4 w-4" strokeWidth={1.5} />
                    </Button>
                  </div>

                  <Button
                    className="h-10 w-full rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary/90"
                    onClick={goAuth}
                  >
                    {isLoggedIn
                      ? userName || t("header.myAccount")
                      : t("header.login")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
