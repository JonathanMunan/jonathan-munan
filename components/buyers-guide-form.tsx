"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";
import { siteConfig } from "@/config/site";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "error"; message: string };

export function BuyersGuideForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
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
      const response = await fetch("/api/buyers-guide", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      trackLead("buyer-guide");
      setIsUnlocked(true);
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

  if (isUnlocked) {
    return (
      <div>
        <p className="text-base font-semibold text-white">
          You&apos;re all set. Grab your copy:
        </p>
        <a
          href="/calgary-buyers-guide.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-flex bg-[#aeb7ad] px-6 py-3 text-base font-medium text-black transition-colors hover:bg-white"
        >
          Download the guide (PDF)
        </a>
        <p className="mt-4 text-sm leading-6 text-zinc-400">
          Questions while you read? Text me at {siteConfig.phone}. That&apos;s not
          a bot, it&apos;s actually me.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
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

      <div className="grid max-w-md gap-3">
        <label>
          <span className="sr-only">First name</span>
          <input
            type="text"
            name="firstName"
            required
            placeholder="First name"
            autoComplete="given-name"
            className="w-full border border-zinc-700 bg-transparent px-4 py-3 text-base text-white placeholder:text-zinc-400 focus:border-[#aeb7ad] focus:outline-none"
          />
        </label>
        <label>
          <span className="sr-only">Email address</span>
          <input
            type="email"
            name="email"
            required
            placeholder="Email address"
            autoComplete="email"
            className="w-full border border-zinc-700 bg-transparent px-4 py-3 text-base text-white placeholder:text-zinc-400 focus:border-[#aeb7ad] focus:outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex justify-center bg-[#aeb7ad] px-6 py-3 text-base font-medium text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "One second..." : "Send me the guide"}
        </button>
      </div>

      {submission.status === "error" ? (
        <p className="mt-3 text-sm text-red-400">{submission.message}</p>
      ) : null}

      <p className="mt-4 max-w-md text-xs leading-5 text-zinc-400">
        You&apos;ll also get my monthly plain-language Calgary market update.
        Unsubscribe anytime, no hard feelings.
      </p>
    </form>
  );
}
