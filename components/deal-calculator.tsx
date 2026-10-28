"use client";

import { useId, useState } from "react";

const AMORTIZATION_YEARS = 25;

type Key = "price" | "downPct" | "rate" | "rent" | "costs";

// Kept as text so people can type freely ("4.79", "450,000"); parsed below.
const defaults: Record<Key, string> = {
  price: "450,000",
  downPct: "20",
  rate: "5",
  rent: "2,400",
  costs: "650",
};

function parse(raw: string) {
  // parseFloat keeps the first valid number, so a stray second "." in
  // "4.29.5" reads as 4.29 instead of silently becoming 0.
  const value = parseFloat(raw.replace(/[^0-9.]/g, ""));
  return Number.isFinite(value) ? value : 0;
}

// Canadian fixed mortgages compound semi-annually, so the monthly rate is
// derived from the semi-annual one rather than simply rate / 12.
function monthlyPayment(principal: number, annualRatePct: number) {
  if (principal <= 0) {
    return 0;
  }

  const n = AMORTIZATION_YEARS * 12;

  if (annualRatePct <= 0) {
    return principal / n;
  }

  const r = Math.pow(1 + annualRatePct / 100 / 2, 1 / 6) - 1;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

const money = (value: number) =>
  `${value < 0 ? "-" : ""}$${Math.abs(Math.round(value)).toLocaleString("en-CA")}`;

const percent = (value: number) =>
  Number.isFinite(value) ? `${value.toFixed(1)}%` : "n/a";

export function DealCalculator() {
  const [raw, setRaw] = useState(defaults);
  const id = useId();
  const inputs = {
    price: parse(raw.price),
    downPct: parse(raw.downPct),
    rate: parse(raw.rate),
    rent: parse(raw.rent),
    costs: parse(raw.costs),
  };

  const down = inputs.price * (inputs.downPct / 100);
  const payment = monthlyPayment(inputs.price - down, inputs.rate);
  const noiMonthly = inputs.rent - inputs.costs;
  const cashFlow = noiMonthly - payment;
  const capRate = inputs.price > 0 ? ((noiMonthly * 12) / inputs.price) * 100 : NaN;
  const cashOnCash = down > 0 ? ((cashFlow * 12) / down) * 100 : NaN;
  const dscr = payment > 0 ? noiMonthly / payment : NaN;

  const fields: { key: Key; label: string; prefix?: string; suffix?: string }[] = [
    { key: "price", label: "Purchase price", prefix: "$" },
    { key: "rent", label: "Monthly rent", prefix: "$" },
    { key: "costs", label: "Monthly costs (tax, insurance, fees, upkeep)", prefix: "$" },
    { key: "downPct", label: "Down payment", suffix: "%" },
    { key: "rate", label: "Mortgage rate", suffix: "%" },
  ];

  const results = [
    { label: "Mortgage payment", value: money(payment), note: `${AMORTIZATION_YEARS}-year amortization` },
    { label: "Monthly cash flow", value: money(cashFlow), tone: cashFlow >= 0 ? "good" : "bad" },
    { label: "Cap rate", value: percent(capRate) },
    { label: "Cash on cash return", value: percent(cashOnCash), note: "On the down payment" },
    {
      label: "Debt coverage (DSCR)",
      value: Number.isFinite(dscr) ? dscr.toFixed(2) : "n/a",
      note: "Lenders often want 1.10 or higher",
    },
  ];

  return (
    <div className="grid border border-ink bg-white lg:grid-cols-[1fr_1fr]">
      <form
        className="grid gap-4 border-b border-ink p-6 sm:p-8 lg:border-b-0 lg:border-r"
        onSubmit={(event) => event.preventDefault()}
        aria-label="Cash flow calculator inputs"
      >
        {fields.map((field) => (
          <label key={field.key} htmlFor={`${id}-${field.key}`} className="block">
            <span className="field-label">{field.label}</span>
            <span className="relative mt-[0.4rem] block">
              {field.prefix ? (
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-ink-soft">
                  {field.prefix}
                </span>
              ) : null}
              <input
                id={`${id}-${field.key}`}
                inputMode="decimal"
                value={raw[field.key]}
                onChange={(event) =>
                  setRaw((prev) => ({ ...prev, [field.key]: event.target.value }))
                }
                className={`field mt-0 font-mono ${field.prefix ? "pl-7" : ""} ${
                  field.suffix ? "pr-9" : ""
                }`}
              />
              {field.suffix ? (
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-ink-soft">
                  {field.suffix}
                </span>
              ) : null}
            </span>
          </label>
        ))}
      </form>

      <div className="flex flex-col bg-paper p-6 sm:p-8" aria-live="polite">
        <h3 className="font-mono text-[13px] text-ash-ink">Your rough numbers</h3>
        <dl className="mt-3 border-t border-ink">
          {results.map((result) => (
            <div
              key={result.label}
              className="flex items-baseline justify-between gap-4 border-b border-rule py-3.5"
            >
              <dt>
                <span className="block">{result.label}</span>
                {result.note ? (
                  <span className="block text-xs text-ink-soft">{result.note}</span>
                ) : null}
              </dt>
              <dd
                className={`font-mono text-xl ${
                  result.tone === "good"
                    ? "form-success"
                    : result.tone === "bad"
                      ? "form-error"
                      : ""
                }`}
              >
                {result.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 text-sm leading-6 text-ink-soft">
          A quick check only. On a real listing I use actual rent comps, the
          property tax bill, condo fees and reserve fund, and current lender
          rates.
        </p>
        <a href="#deal-check" className="btn-primary mt-6 self-start">
          Send me a listing to check
        </a>
      </div>
    </div>
  );
}
