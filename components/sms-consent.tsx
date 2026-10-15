import Link from "next/link";

type SmsConsentProps = {
  className?: string;
};

// Carrier-required SMS opt-in disclosure. Shown on every form that collects a
// phone number. Phone stays optional, so agreeing to texts is never required to
// submit a form.
export function SmsConsent({ className = "" }: SmsConsentProps) {
  return (
    <p className={`text-xs leading-5 text-zinc-400 ${className}`}>
      If you share your phone number, you agree to receive text messages from
      Mugano Ventures Inc. (Jonathan Munan, Realtor with CIR Realty) about your
      inquiry and related real estate services. Message frequency varies.
      Msg &amp; data rates may apply. Reply STOP to opt out or HELP for help.
      Consent is not a condition of any service. See our{" "}
      <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
        Privacy Policy
      </Link>{" "}
      and{" "}
      <Link href="/terms" className="underline underline-offset-2 hover:text-white">
        SMS Terms
      </Link>
      .
    </p>
  );
}
