import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-title"
        >
          <div className="w-full max-w-md border border-border bg-card p-6 sm:p-8">
            <p className="text-xs font-medium text-muted-foreground">
              CivicReport
            </p>
            <h2
              id="welcome-title"
              className="mt-3 text-2xl font-medium tracking-tight text-foreground"
            >
              Report what needs fixing
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              File civic issues with photos and location, follow progress, and
              keep a public record of what gets resolved. Continue to review how
              we handle your information.
            </p>
            <Button
              onClick={handleEnterWelcome}
              className="mt-8 h-11 w-full rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary/90"
            >
              Continue
            </Button>
          </div>
        </div>
      )}

      {showPrivacy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div className="w-full max-w-md border border-border bg-card p-6 sm:p-8">
            <p className="text-xs font-medium text-muted-foreground">
              Before you continue
            </p>
            <h2
              id="privacy-title"
              className="mt-3 text-2xl font-medium tracking-tight text-foreground"
            >
              Privacy policy
            </h2>
            <div className="mt-4 max-h-48 overflow-y-auto text-sm leading-relaxed text-muted-foreground">
              <ol className="list-decimal space-y-3 pl-5">
                <li>
                  By using CivicReport, you agree to the collection and use of
                  your information in accordance with this policy. Your data
                  will only be used for improving community services and will
                  not be shared with unauthorized parties.
                </li>
                <li>
                  Please review this policy carefully before continuing.
                  Continuing confirms that you understand and accept these
                  terms.
                </li>
              </ol>
              <p className="mt-4">
                Full details are available on the{" "}
                <a
                  href="/privacy-policy"
                  className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Privacy Policy
                </a>{" "}
                page.
              </p>
            </div>

            <div className="mt-6 flex items-start gap-2.5">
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
              className="mt-6 h-11 w-full rounded-md bg-primary text-primary-foreground shadow-none hover:bg-primary/90 disabled:opacity-50"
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
