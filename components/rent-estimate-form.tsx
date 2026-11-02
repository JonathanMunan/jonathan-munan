"use client";

import { FormEvent, useState } from "react";
import { SmsConsent } from "@/components/sms-consent";
import { siteConfig } from "@/config/site";
import { trackLead } from "@/lib/track";

const selects = [
  {
    name: "propertyType",
    label: "Property type",
    options: ["Detached house", "Semi or townhouse", "Condo apartment", "Basement or garden suite", "Duplex or multi-unit"],
  },
  {
    name: "bedrooms",
    label: "Bedrooms",
    options: ["Studio", "1", "2", "3", "4 or more"],
  },
  {
    name: "availability",
    label: "When is it available?",
    options: ["Vacant now", "Current tenant is moving out", "Buying it soon", "Just exploring"],
  },
  {
    name: "service",
    label: "What do you need?",
    options: ["Find a tenant", "Full property management", "Not sure yet"],
  },
];

export function RentEstimateForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/landlords", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      trackLead("rent-estimate");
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
      <div className="border border-ink bg-paper p-8" role="status">
        <p className="text-2xl font-medium">Got it, thanks.</p>
        <p className="mt-3 max-w-md leading-7 text-ink-soft">
          I&apos;ll pull comparable rentals near your property and send you a
          realistic rent range, usually within one to two business days.
        </p>
        <p className="mt-4 text-sm text-ink-soft">
          Need a tenant fast? Text me at {siteConfig.phone}.
        </p>
      </div>
    );
  }

  return (
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
      <label className="sr-only" aria-hidden="true">
        Company
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" />
      </label>

      <label className="block sm:col-span-2">
        <span className="field-label">Property address</span>
        <input
          type="text"
          name="address"
          required
          placeholder="Street address, Calgary"
          autoComplete="street-address"
          suppressHydrationWarning
          className="field"
        />
      </label>

      {selects.map((select) => (
        <label key={select.name} className="block">
          <span className="field-label">{select.label}</span>
          <select
            name={select.name}
            defaultValue={select.options[0]}
            suppressHydrationWarning
            className="field"
          >
            {select.options.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      ))}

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
        <span className="field-label">Last name</span>
        <input
          type="text"
          name="lastName"
          autoComplete="family-name"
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

      <label className="block">
        <span className="field-label">Phone (optional)</span>
        <input type="tel" name="phone" autoComplete="tel" suppressHydrationWarning className="field" />
      </label>

      <SmsConsent className="-mt-1 sm:col-span-2" />

      {error ? (
        <p className="form-error text-sm font-medium sm:col-span-2" role="alert">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button type="submit" disabled={isSubmitting} suppressHydrationWarning className="btn-primary">
          {isSubmitting ? "Sending..." : "Get my rent estimate"}
        </button>
        <p className="text-xs leading-5 text-ink-soft">Free, with no obligation.</p>
      </div>
    </form>
  );
}
