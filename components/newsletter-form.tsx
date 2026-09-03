"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function NewsletterForm({ className = "mt-5" }: { className?: string }) {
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
            className="h-11 w-full rounded bg-[#1d1d1d] px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-400 focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad]"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          suppressHydrationWarning
          className="h-11 shrink-0 cursor-pointer rounded bg-[#aeb7ad] px-5 text-sm font-medium text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Signing up..." : "Sign up"}
        </button>
      </div>

      {submission.message ? (
        <p
          className={`mt-3 text-sm font-medium ${
            submission.status === "success" ? "text-[#c9d6c7]" : "text-red-300"
          }`}
          role={submission.status === "error" ? "alert" : "status"}
        >
          {submission.message}
        </p>
      ) : null}
    </form>
  );
}
