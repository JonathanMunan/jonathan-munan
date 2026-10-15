"use client";

import { FormEvent, useState } from "react";
import { SmsConsent } from "@/components/sms-consent";
import type { InquiryField } from "@/components/service-inquiry-page";
import { trackLead } from "@/lib/track";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function InquiryForm({
  fields,
  submitLabel,
  inquiryType,
}: {
  fields: InquiryField[];
  submitLabel: string;
  inquiryType: string;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
    message: "",
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setIsSubmitting(true);
    setSubmission({ status: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to send your message.");
      }

      form.reset();
      trackLead(inquiryType.toLowerCase());
      setSubmission({
        status: "success",
        message:
          data.message ??
          "Thanks, your message is in. I reply personally, usually within a few hours during the day.",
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
      <input type="hidden" name="inquiryType" value={inquiryType} />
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

      {fields.map((field) => (
        <label
          key={field.name}
          className={field.fullWidth ? "col-span-2 block" : "block"}
        >
          <span className="text-sm font-bold uppercase text-white sm:text-base">
            {field.label}
          </span>
          <FieldControl field={field} />
        </label>
      ))}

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
        {isSubmitting ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}

function FieldControl({ field }: { field: InquiryField }) {
  const className =
    "mt-3 w-full rounded bg-[#1d1d1d] px-4 text-sm text-white outline-none transition-colors focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad]";

  if (field.kind === "textarea") {
    return (
      <textarea
        name={field.name}
        rows={4}
        required
        suppressHydrationWarning
        className={`${className} min-h-30 resize-y py-3`}
      />
    );
  }

  return (
    <input
      type={field.type ?? "text"}
      name={field.name}
      required={!field.optional}
      autoComplete={field.name === "email" ? "email" : "off"}
      suppressHydrationWarning
      className={`${className} h-12 sm:h-[48px]`}
    />
  );
}
