import React, { useState, useEffect } from "react";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./WelcomeModal.css";

const WelcomeModal: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem("hasSeenWelcomeModal");
    const hasAcceptedPrivacy = sessionStorage.getItem("hasAcceptedPrivacy");

    if (!hasSeenWelcome) {
      setShowWelcome(true);
    } else if (!hasAcceptedPrivacy) {
      setShowPrivacy(true);
    }
  }, []);

  const handleEnterWelcome = () => {
    setShowWelcome(false);
    sessionStorage.setItem("hasSeenWelcomeModal", "true");
    setTimeout(() => setShowPrivacy(true), 300);
  };

  const handleAcceptPrivacy = () => {
    if (!accepted) return;
    setShowPrivacy(false);
    sessionStorage.setItem("hasAcceptedPrivacy", "true");
  };

  return (
    <>
      {showWelcome && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
        >
          <div className="animate-fade-in-down w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-elevated)] sm:p-8">
            <div className="mb-5 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-md gradient-civic">
                <Shield className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
              </div>
            </div>
            <h2
              id="welcome-title"
              className="text-center text-2xl font-semibold tracking-tight text-foreground"
            >
              Welcome to CivicReport
            </h2>
            <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
              Report civic issues, track progress, and help improve your community.
              Continue to review how we handle your information.
            </p>
            <Button
              onClick={handleEnterWelcome}
              className="btn-civic-primary mt-6 h-11 w-full"
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {showPrivacy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div className="animate-fade-in-down w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-elevated)] sm:p-8">
            <h2
              id="privacy-title"
              className="text-center text-2xl font-semibold tracking-tight text-foreground"
            >
              Privacy Policy
            </h2>
            <div className="mt-4 max-h-48 overflow-y-auto text-left text-sm leading-relaxed text-muted-foreground">
              <ol className="list-decimal space-y-3 pl-5">
                <li>
                  By using CivicReport, you agree to the collection and use of your
                  information in accordance with this policy. Your data will only be
                  used for improving community services and will not be shared with
                  unauthorized parties.
                </li>
                <li>
                  Please review this policy carefully before continuing. Continuing
                  confirms that you understand and accept these terms.
                </li>
              </ol>
            </div>

            <div className="mt-5 flex items-start justify-center gap-2">
              <input
                type="checkbox"
                id="accept"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <label
                htmlFor="accept"
                className="text-left text-sm text-foreground"
              >
                I have read and accept the Privacy Policy
              </label>
            </div>

            <Button
              onClick={handleAcceptPrivacy}
              disabled={!accepted}
              className="btn-civic-primary mt-6 h-11 w-full disabled:opacity-50"
            >
              Accept and continue
            </Button>
          </div>
        </div>
      )}
    </>
  );
};

export default WelcomeModal;
