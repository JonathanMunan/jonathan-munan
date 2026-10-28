"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function NewsletterForm({
  className = "mt-5",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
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
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to sign you up.");
      }

      form.reset();
      trackLead("newsletter");
      setSubmission({
        status: "success",
        message: data.message ?? "You're on the list. Talk soon.",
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
    <form className={className} onSubmit={handleSubmit}>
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

      <div className="flex max-w-md gap-2">
        <label className="min-w-0 flex-1">
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="Your email address"
            suppressHydrationWarning
            className="field mt-0 h-12"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          suppressHydrationWarning
          className="btn-ash h-12 shrink-0 px-5"
        >
          {isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </div>

      {submission.message ? (
        <p
          className={`mt-3 text-sm font-medium ${
            tone === "dark"
              ? submission.status === "success"
                ? "text-[#c9d6c7]"
                : "text-red-300"
              : submission.status === "success"
                ? "form-success"
                : "form-error"
          }`}
          role={submission.status === "error" ? "alert" : "status"}
        >
          {submission.message}
        </p>
      ) : null}
    </form>
  );
}
