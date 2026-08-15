// Fire a conversion event to Meta (Lead) and GA4 (generate_lead).
// Safe to call anywhere client-side; silently no-ops if a tag is absent.
export function trackLead(source: string) {
  if (typeof window === "undefined") {
    return;
  }

  const w = window as typeof window & {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
  };

  w.fbq?.("track", "Lead", { content_name: source });
  w.gtag?.("event", "generate_lead", { form: source });
}
