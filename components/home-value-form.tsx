"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";
import { SmsConsent } from "@/components/sms-consent";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const inputClassName = "field";

const labelClassName = "field-label";

export function HomeValueForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    setIsSubmitting(true);
    setSubmission({ status: "idle", message: "" });

    try {
      const response = await fetch("/api/home-value", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to send your request.");
      }

      form.reset();
      trackLead("valuation");
      setSubmission({
        status: "success",
        message: data.message ?? "Thanks! Your valuation request is in.",
      });
    } catch (error) {
      setSubmission({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" aria-hidden="true">
        Company
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
        />
      </label>

      <label className="block">
        <span className={labelClassName}>First Name</span>
        <input
          type="text"
          name="firstName"
          required
          suppressHydrationWarning
          className={inputClassName}
        />
      </label>

      <label className="block">
        <span className={labelClassName}>Last Name</span>
        <input
          type="text"
          name="lastName"
          suppressHydrationWarning
          className={inputClassName}
        />
      </label>

      <label className="block">
        <span className={labelClassName}>Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          suppressHydrationWarning
          className={inputClassName}
        />
      </label>

      <label className="block">
        <span className={labelClassName}>Phone (optional)</span>
        <input
          type="tel"
          name="phone"
          suppressHydrationWarning
          className={inputClassName}
        />
      </label>

      <label className="block sm:col-span-2">
        <span className={labelClassName}>Property Address</span>
        <input
          type="text"
          name="address"
          required
          placeholder="Street address, Calgary"
          suppressHydrationWarning
          className={inputClassName}
        />
      </label>

      <label className="block">
        <span className={labelClassName}>Property Type</span>
        <select
          name="propertyType"
          defaultValue="Detached"
          suppressHydrationWarning
          className={inputClassName}
        >
          <option>Detached</option>
          <option>Semi-detached</option>
          <option>Townhouse</option>
          <option>Apartment condo</option>
          <option>Other</option>
        </select>
      </label>

      <label className="block">
        <span className={labelClassName}>Timeframe</span>
        <select
          name="timeframe"
          defaultValue="Just curious"
          suppressHydrationWarning
          className={inputClassName}
        >
          <option>Just curious</option>
          <option>Thinking about it (6 to 12 months)</option>
          <option>Planning to list soon</option>
        </select>
      </label>

      {submission.message ? (
        <p
          className={`text-sm font-medium sm:col-span-2 ${
            submission.status === "success" ? "form-success" : "form-error"
          }`}
          role={submission.status === "error" ? "alert" : "status"}
        >
          {submission.message}
        </p>
      ) : null}

      <SmsConsent className="-mt-1 sm:col-span-2" />

      <button
        type="submit"
        disabled={isSubmitting}
        suppressHydrationWarning
        className="btn-primary mt-1 sm:col-span-2"
      >
        {isSubmitting ? "Sending..." : "Get My Free Valuation"}
      </button>

      <p className="text-xs leading-5 text-ink-soft sm:col-span-2">
        No spam and no obligation. You get a real analysis, and whether you
        list with me, later, or never is entirely up to you.
      </p>
    </form>
  );
}
