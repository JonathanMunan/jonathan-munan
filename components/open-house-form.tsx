"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";
import { SmsConsent } from "@/components/sms-consent";

type SubmissionState =
  | { status: "idle"; message: "" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const inputClassName =
  "mt-3 w-full rounded bg-[#1d1d1d] px-4 text-base text-white outline-none transition-colors focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad] h-12 sm:h-[48px]";

const labelClassName = "text-sm font-bold uppercase text-white sm:text-base";

export function OpenHouseForm({ property }: { property?: string }) {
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
      const response = await fetch("/api/open-house", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Unable to sign you in.");
      }

      form.reset();
      trackLead("open-house");
      setSubmission({
        status: "success",
        message: data.message ?? "You're signed in. Thanks for stopping by!",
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

  if (submission.status === "success") {
    return (
      <div className="rounded bg-[#161a17] px-6 py-10 text-center">
        <p className="text-2xl font-semibold uppercase">You&apos;re in!</p>
        <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-zinc-400">
          Thanks for stopping by. Enjoy the home, and if any question pops
          into your head, I&apos;m the guy by the door.
        </p>
      </div>
    );
  }

  return (
    <form className="grid gap-6" onSubmit={handleSubmit}>
      {property ? (
        <input type="hidden" name="property" value={property} />
      ) : null}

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

      <div className="grid grid-cols-2 gap-x-6 gap-y-6">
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
      </div>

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

      <label className="block">
        <span className={labelClassName}>Where are you at?</span>
        <select
          name="situation"
          defaultValue="Just looking"
          suppressHydrationWarning
          className={inputClassName}
        >
          <option>Just looking</option>
          <option>Starting my search</option>
          <option>Actively searching</option>
          <option>Need to sell first</option>
          <option>Working with an agent already</option>
        </select>
      </label>

      {submission.message ? (
        <p className="text-sm font-medium text-red-300" role="alert">
          {submission.message}
        </p>
      ) : null}

      <SmsConsent tone="dark" />

      <button
        type="submit"
        disabled={isSubmitting}
        suppressHydrationWarning
        className="h-12 cursor-pointer bg-[#aeb7ad] text-base font-medium text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
