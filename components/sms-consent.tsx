import Link from "next/link";

type SmsConsentProps = {
  className?: string;
  tone?: "light" | "dark";
};

// Carrier-required SMS opt-in disclosure. Shown on every form that collects a
// phone number. Phone stays optional, so agreeing to texts is never required to
// submit a form.
export function SmsConsent({ className = "", tone = "light" }: SmsConsentProps) {
  const linkHover = tone === "dark" ? "hover:text-white" : "hover:text-ink";

  return (
    <p
      className={`text-xs leading-5 ${
        tone === "dark" ? "text-zinc-400" : "text-ink-soft"
      } ${className}`}
    >
      I agree to be contacted by MUGANO VENTURES INC. via call, email, and text
      for real estate services. To opt out, you can reply &apos;stop&apos; at
      any time or reply &apos;help&apos; for assistance. You can also click the
      unsubscribe link in the emails. Message and data rates may apply. Message
      frequency may vary.{" "}
      <Link href="/privacy" className={`underline underline-offset-2 ${linkHover}`}>
        Privacy Policy
      </Link>{" "}
      &middot;{" "}
      <Link href="/terms" className={`underline underline-offset-2 ${linkHover}`}>
        SMS Terms
      </Link>
    </p>
  );
}
