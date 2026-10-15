"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";
import { SmsConsent } from "@/components/sms-consent";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const inputClassName =
  "mt-3 w-full rounded bg-[#1d1d1d] px-4 text-sm text-white outline-none transition-colors focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad] h-12 sm:h-[48px]";

const labelClassName = "text-sm font-bold uppercase text-white sm:text-base";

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
      className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-8 sm:gap-y-8"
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

      <label className="col-span-2 block">
        <span className={labelClassName}>Property Address</span>
        <input
          type="text"
          name="address"
          required
          placeholder="Street address, Calgary"
          suppressHydrationWarning
          className={`${inputClassName} placeholder:text-zinc-400`}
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
          className={`col-span-2 text-sm font-medium ${
            submission.status === "success" ? "text-[#c9d6c7]" : "text-red-300"
          }`}
          role={submission.status === "error" ? "alert" : "status"}
        >
          {submission.message}
        </p>
      ) : null}

      <SmsConsent className="col-span-2 -mt-2" />

      <button
        type="submit"
        disabled={isSubmitting}
        suppressHydrationWarning
        className="col-span-2 mt-1 h-11 cursor-pointer bg-[#aeb7ad] text-sm font-medium text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70 sm:h-[46px] sm:text-base"
      >
        {isSubmitting ? "Sending..." : "Get My Free Valuation"}
      </button>

      <p className="col-span-2 text-xs leading-5 text-zinc-400">
        No spam and no obligation. You get a real analysis, and whether you
        list with me, later, or never is entirely up to you.
      </p>
    </form>
  );
}
