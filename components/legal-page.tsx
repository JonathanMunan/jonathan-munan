import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";

type LegalSection = {
  heading: string;
  body: ReactNode;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

// Plain, readable layout for policy pages.
export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <div>
      <section className="pb-24 pt-12 sm:pt-16 lg:pb-32">
        <Container>
          <div className="max-w-3xl">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
              {title}
            </h1>
            <p className="mt-6 text-base leading-7 text-ink-soft sm:text-lg">
              {description}
            </p>
            <p className="mt-4 font-mono text-[13px] text-ash-ink">Last updated {updated}</p>

            <div className="mt-12 space-y-10 border-t border-ink pt-10">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-medium">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-7 text-ink-soft [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2">
                    {section.body}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
