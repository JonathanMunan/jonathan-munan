"use client";

import { FormEvent, useState } from "react";
import { trackLead } from "@/lib/track";
import { siteConfig } from "@/config/site";
import { SmsConsent } from "@/components/sms-consent";

type Question = {
  id: string;
  prompt: string;
  options: string[];
};

const QUESTIONS: Question[] = [
  {
    id: "propertyType",
    prompt: "What are you looking to buy?",
    options: [
      "Single family rental",
      "Semi or townhouse",
      "Apartment condo",
      "Multi-family, up to 4 units",
      "Commercial",
      "Not sure yet",
    ],
  },
  {
    id: "experience",
    prompt: "Where are you at right now?",
    options: [
      "Buying my first investment property",
      "I own one or two",
      "I own three or more",
      "Just researching for now",
    ],
  },
  {
    id: "budget",
    prompt: "What is your target budget?",
    options: [
      "Under $300K",
      "$300K to $500K",
      "$500K to $750K",
      "$750K to $1M",
      "Over $1M",
      "Depends on the deal",
    ],
  },
  {
    id: "priority",
    prompt: "What matters most to you?",
    options: [
      "Monthly cash flow",
      "Long term appreciation",
      "Both, balanced",
      "Tax advantages",
    ],
  },
  {
    id: "timeline",
    prompt: "What is your timeline?",
    options: [
      "Ready now",
      "Next 3 to 6 months",
      "6 to 12 months",
      "Just watching the market",
    ],
  },
];

const TOTAL_STEPS = QUESTIONS.length + 1;

const inputClassName =
  "mt-3 h-12 w-full rounded bg-[#1d1d1d] px-4 text-base text-white outline-none transition-colors focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad] sm:h-[48px]";

export function InvestorQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [error, setError] = useState("");

  function choose(id: string, value: string) {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    setStep((prev) => prev + 1);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const contact = Object.fromEntries(new FormData(form).entries());

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/investors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...answers, ...contact }),
      });
      const data = (await response.json()) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong.");
      }

      trackLead("investor");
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
      <div className="rounded bg-[#161a17] px-8 py-12 text-center">
        <p className="text-3xl font-semibold uppercase">You&apos;re in.</p>
        <p className="mx-auto mt-4 max-w-md text-base leading-7 text-zinc-400">
          I&apos;ll run the numbers on Calgary properties that fit what you
          described and send them over, usually within two business days. If
          nothing out there works right now, I&apos;ll tell you that instead of
          wasting your time.
        </p>
        <p className="mt-6 text-sm text-zinc-400">
          Want to talk sooner? Text me at {siteConfig.phone}.
        </p>
      </div>
    );
  }

  const question = QUESTIONS[step];

  return (
    <div>
      <div className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
        <span>
          Step {step + 1} of {TOTAL_STEPS}
        </span>
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep((prev) => prev - 1)}
            className="cursor-pointer transition-colors hover:text-white"
          >
            Back
          </button>
        ) : null}
      </div>

      <div className="mt-3 h-1 w-full bg-zinc-800">
        <div
          className="h-1 bg-[#aeb7ad] transition-all duration-300"
          style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
        />
      </div>

      {question ? (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold uppercase leading-tight sm:text-3xl">
            {question.prompt}
          </h2>
          <div className="mt-8 grid gap-3">
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => choose(question.id, option)}
                className="cursor-pointer border border-zinc-700 px-5 py-4 text-left text-base text-white transition-colors hover:border-[#aeb7ad] hover:bg-[#161a17] sm:text-lg"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <form className="mt-10" onSubmit={handleSubmit}>
          <h2 className="text-2xl font-semibold uppercase leading-tight sm:text-3xl">
            Where should I send it?
          </h2>
          <p className="mt-4 max-w-lg text-base leading-7 text-zinc-400">
            I&apos;ll put together Calgary properties that match what you
            described, with the actual numbers run on each one. No newsletter
            spam, no drip campaign.
          </p>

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

          <div className="mt-8 grid max-w-lg gap-5">
            <label className="block">
              <span className="text-sm font-bold uppercase text-white sm:text-base">
                First Name
              </span>
              <input
                type="text"
                name="firstName"
                required
                autoComplete="given-name"
                suppressHydrationWarning
                className={inputClassName}
              />
            </label>

            <label className="block">
              <span className="text-sm font-bold uppercase text-white sm:text-base">
                Email
              </span>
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
              <span className="text-sm font-bold uppercase text-white sm:text-base">
                Phone (optional)
              </span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                suppressHydrationWarning
                className={inputClassName}
              />
            </label>

            {error ? (
              <p className="text-sm font-medium text-red-300" role="alert">
                {error}
              </p>
            ) : null}

            <SmsConsent />

            <button
              type="submit"
              disabled={isSubmitting}
              suppressHydrationWarning
              className="mt-1 h-12 cursor-pointer bg-[#aeb7ad] text-base font-medium text-black transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Send me the numbers"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
