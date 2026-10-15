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

// Plain, readable layout for policy pages, styled to match the dark site.
export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: LegalPageProps) {
  return (
    <div className="bg-black text-white">
      <section className="pb-28 pt-32 sm:pt-36 lg:pb-36 lg:pt-40">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-bold text-white sm:text-sm">{eyebrow}</p>
            <h1 className="mt-4 text-2xl font-semibold uppercase leading-none sm:text-4xl lg:text-[2.85rem]">
              {title}
            </h1>
            <p className="mt-6 text-base leading-7 text-zinc-300 sm:text-lg">
              {description}
            </p>
            <p className="mt-4 text-sm text-zinc-500">Last updated {updated}</p>

            <div className="mt-14 space-y-10 border-t border-white/10 pt-10">
              {sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-white">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-base leading-7 text-zinc-300 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-white [&_li]:ml-5 [&_strong]:font-semibold [&_strong]:text-white [&_ul]:list-disc [&_ul]:space-y-2">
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
