"use client";

import { FormEvent, useState } from "react";
import { SmsConsent } from "@/components/sms-consent";
import { siteConfig } from "@/config/site";
import { trackLead } from "@/lib/track";

const plans = [
  "Rent it out long term",
  "Live in one unit, rent the rest",
  "Short-term rental",
  "Renovate and resell",
  "Not sure yet",
];

export function DealCheckForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/investors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      trackLead("deal-check");
      setIsDone(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isDone) {
    return (
      <div className="border border-ink bg-white p-8" role="status">
        <p className="text-2xl font-medium">Got it. I&apos;m on it.</p>
        <p className="mt-3 max-w-md leading-7 text-ink-soft">
          I&apos;ll run the numbers on that listing and send them back, usually
          within two business days. If it doesn&apos;t work as an investment,
          I&apos;ll tell you why.
        </p>
        <p className="mt-4 text-sm text-ink-soft">
          Need it sooner? Text me at {siteConfig.phone}.
        </p>
      </div>
    );
  }

  return (
    <form
      className="grid gap-4 border border-ink bg-white p-6 sm:grid-cols-2 sm:p-8"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" aria-hidden="true">
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" />
      </label>

      <label className="block sm:col-span-2">
        <span className="field-label">Listing link or MLS number</span>
        <input
          type="text"
          name="listing"
          required
          placeholder="realtor.ca link or A2345678"
          suppressHydrationWarning
          className="field"
        />
      </label>

      <label className="block sm:col-span-2">
        <span className="field-label">What would you do with it?</span>
        <select name="plan" defaultValue={plans[0]} suppressHydrationWarning className="field">
          {plans.map((plan) => (
            <option key={plan}>{plan}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="field-label">First name</span>
        <input
          type="text"
          name="firstName"
          required
          autoComplete="given-name"
          suppressHydrationWarning
          className="field"
        />
      </label>

      <label className="block">
        <span className="field-label">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          suppressHydrationWarning
          className="field"
        />
      </label>

      <label className="block sm:col-span-2">
        <span className="field-label">Phone (optional, for a faster answer)</span>
        <input
          type="tel"
          name="phone"
          autoComplete="tel"
          suppressHydrationWarning
          className="field"
        />
      </label>

      <SmsConsent className="-mt-1 sm:col-span-2" />

      {error ? (
        <p className="form-error text-sm font-medium sm:col-span-2" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} suppressHydrationWarning className="btn-primary">
          {isSubmitting ? "Sending..." : "Check this deal"}
        </button>
        <p className="text-xs leading-5 text-ink-soft">
          Free. No obligation, no drip emails.
        </p>
      </div>
    </form>
  );
}
