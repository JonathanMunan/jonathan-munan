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
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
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
          className={field.fullWidth ? "block sm:col-span-2" : "block"}
        >
          <span className="field-label">
            {field.label}
          </span>
          <FieldControl field={field} />
        </label>
      ))}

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
        className="btn-primary mt-1 sm:col-span-2 sm:justify-self-start"
      >
        {isSubmitting ? "Sending..." : submitLabel}
      </button>
    </form>
  );
}

function FieldControl({ field }: { field: InquiryField }) {
  const className = "field";

  if (field.kind === "textarea") {
    return (
      <textarea
        name={field.name}
        rows={4}
        required
        suppressHydrationWarning
        className={className}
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
      className={className}
    />
  );
}
