import React, { useState } from "react";
import { Button } from "@/components/ui/button";

interface PrivacyPolicyModalProps {
  onAgree: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ onAgree }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="standalone-privacy-title"
    >
      <div className="w-full max-w-md rounded-lg border border-border bg-card p-6 shadow-[var(--shadow-elevated)] sm:p-8">
        <h2
          id="standalone-privacy-title"
          className="text-center text-2xl font-semibold tracking-tight text-foreground"
        >
          Privacy Policy
        </h2>
        <p className="mt-4 text-left text-sm leading-relaxed text-muted-foreground">
          Your privacy is important to us. It is our policy to respect your privacy
          regarding any information we may collect from you across our website, and
          other sites we own and operate.
        </p>
        <p className="mt-3 text-left text-sm leading-relaxed text-muted-foreground">
          We only ask for personal information when we truly need it to provide a
          service to you. We collect it by fair and lawful means, with your knowledge
          and consent. We also let you know why we are collecting it and how it will
          be used.
        </p>
        <div className="mt-5 flex items-start justify-center gap-2">
          <input
            type="checkbox"
            id="privacy-agree"
            checked={isChecked}
            onChange={() => setIsChecked(!isChecked)}
            className="mt-0.5 h-4 w-4 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <label htmlFor="privacy-agree" className="text-left text-sm text-foreground">
            I agree to the Privacy Policy
          </label>
        </div>
        <Button
          onClick={onAgree}
          disabled={!isChecked}
          className="btn-civic-primary mt-6 h-11 w-full disabled:opacity-50"
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default PrivacyPolicyModal;
