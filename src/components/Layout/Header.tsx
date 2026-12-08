import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Menu, X, Shield, Mic, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NotificationDropdown } from "@/components/Notifications/NotificationDropdown";
import { ThemeToggle } from "@/components/Theme/ThemeToggle";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { getToken, authApi } from "@/lib/api";

// Knowledge base from chatbot for answering queries
const FAQs = [
  { q: /hello|hi|hey/i, a: "Hi! I'm Civic. I can help you report issues, find the map, and answer questions about this app." },
  { q: /report|issue|complaint/i, a: "To report an issue, go to Report Issue, fill details, attach a photo, and submit. You'll get updates in your dashboard." },
  { q: /map|explore/i, a: "Open Map Explorer to view reported issues on the map and filter by category or status." },
  { q: /login|sign ?in/i, a: "Use Login to access your account. New users can sign up from the Signup page." },
  { q: /privacy|data/i, a: "We respect your privacy. Read our Privacy Policy page for details on data usage and storage." },
  { q: /contact|support|help/i, a: "You can reach the team via the Contact page. Provide a brief description and your email." },
  { q: /categories|types|what can i report/i, a: "You can report roads, streetlights, garbage, drainage, buildings, and other civic infrastructure issues." },
  { q: /photo|image|picture|upload/i, a: "Please upload clear images (JPEG/PNG/WebP). Avoid photos with faces for privacy. Max size is shown on the form." },
  { q: /dashboard|account|my reports/i, a: "Open your Account or Dashboard to track the civic issues you have submitted." },
];

function answerFromKnowledgeBase(message: string): string {
  for (const item of FAQs) {
    if (item.q.test(message)) return item.a;
  }
  return "I'm Civic. Tell me what you need help with: reporting an issue, using the map, logging in, or privacy/contact info.";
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
        setUserName(data.profile?.name || data.user.email?.split("@")[0] || "User");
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

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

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

  const navLinkClass =
    "whitespace-nowrap text-sm font-medium text-foreground/90 hover:text-primary transition-colors";

  return (
    <header className="theme-surface sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 sm:h-16 items-center gap-3">
          {/* Logo & Brand — visual brand preserved; not a document H1 */}
          <a href="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md gradient-civic">
              <Shield className="h-5 w-5 text-primary-foreground" aria-hidden="true" />
            </div>
            <div className="hidden min-w-0 sm:block">
              <p className="truncate text-base font-semibold leading-tight text-foreground">
                {t("header.brand")}
              </p>
              <p className="truncate text-[11px] leading-tight text-muted-foreground">
                {t("header.tagline")}
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            className="ml-4 hidden items-center gap-5 lg:gap-6 md:flex"
            aria-label="Primary"
          >
            <a href="/report" className={navLinkClass}>
              {t("header.reportIssue")}
            </a>
            <a href="/map" className={navLinkClass}>
              {t("header.mapExplorer")}
            </a>
            <a href="/about" className={navLinkClass}>
              {t("header.about")}
            </a>
            <a href="/contact" className={navLinkClass}>
              {t("header.contact")}
            </a>
          </nav>

          {/* Actions */}
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            <NotificationDropdown />
            <ThemeToggle />
            <LanguageSwitcher />

            <Button
              variant={isListening ? "destructive" : "outline"}
              size="icon"
              onClick={startListening}
              title={isListening ? "Listening..." : t("header.askCivic")}
              aria-label={t("header.askCivic")}
              className="hidden h-9 w-9 sm:inline-flex"
            >
              <Mic className="h-4 w-4" />
            </Button>

            {isLoggedIn ? (
              <Button
                className="hidden sm:inline-flex btn-civic-primary h-9 gap-2 px-3"
                onClick={() => (window.location.href = "/account")}
              >
                <User className="h-4 w-4" />
                <span className="max-w-[8rem] truncate">
                  {userName || t("header.myAccount")}
                </span>
              </Button>
            ) : (
              <Button
                className="hidden sm:inline-flex btn-civic-primary h-9 px-3"
                onClick={() => (window.location.href = "/login")}
              >
                {t("header.login")}
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 md:hidden"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-border md:!hidden"
            >
              <nav className="flex flex-col gap-1 py-3" aria-label="Mobile">
                <a
                  href="/report"
                  className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {t("header.reportIssue")}
                </a>
                <a
                  href="/map"
                  className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {t("header.mapExplorer")}
                </a>
                <a
                  href="/about"
                  className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {t("header.about")}
                </a>
                <a
                  href="/contact"
                  className="rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
                >
                  {t("header.contact")}
                </a>
                <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                  <Button
                    variant={isListening ? "destructive" : "outline"}
                    className="w-full justify-start gap-2 sm:hidden"
                    onClick={startListening}
                    aria-label={t("header.askCivic")}
                  >
                    <Mic className="h-4 w-4" />
                    {t("header.askCivic")}
                  </Button>
                  {isLoggedIn ? (
                    <Button
                      className="btn-civic-primary w-full gap-2"
                      onClick={() => (window.location.href = "/account")}
                    >
                      <User className="h-4 w-4" />
                      {userName || t("header.myAccount")}
                    </Button>
                  ) : (
                    <Button
                      className="btn-civic-primary w-full"
                      onClick={() => (window.location.href = "/login")}
                    >
                      {t("header.login")}
                    </Button>
                  )}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
