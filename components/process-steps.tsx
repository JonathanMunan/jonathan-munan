import type { ReactNode } from "react";
import { Container } from "./layout/container";

type Step = {
  title: string;
  detail: string;
};

type ProcessStepsProps = {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: string;
  steps: Step[];
  aside?: ReactNode;
  tone?: "white" | "paper";
};

// A numbered, ruled list of steps: the Ledger way of explaining a process.
export function ProcessSteps({
  id,
  eyebrow,
  title,
  intro,
  steps,
  aside,
  tone = "paper",
}: ProcessStepsProps) {
  const headingId = `${id ?? eyebrow.toLowerCase().replace(/\W+/g, "-")}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`scroll-mt-32 border-t border-rule ${tone === "paper" ? "bg-paper" : ""}`}
    >
      <Container className="flex flex-wrap gap-12 py-20 sm:py-24">
        <div className="min-w-0 flex-[1_1_320px]">
          <p className="eyebrow">{eyebrow}</p>
          <h2
            id={headingId}
            className="mt-4 text-3xl font-medium leading-tight tracking-tight text-balance sm:text-[42px]"
          >
            {title}
          </h2>
          {intro ? <p className="mt-5 max-w-sm text-ink-soft">{intro}</p> : null}
          {aside}
        </div>
        <ol className="grid min-w-0 flex-[2_1_560px] border-t border-ink sm:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="border-b border-rule py-6 pr-6">
              <span className="font-mono text-[13px] text-ash-ink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-lg font-medium">{step.title}</h3>
              <p className="mt-1.5 text-[15px] leading-6 text-ink-soft">{step.detail}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
