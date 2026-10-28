import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HeroReveal, Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/layout/container";
import { HomeValueForm } from "@/components/home-value-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";

export const metadata: Metadata = pageMetadata({
  title: "What's Your Calgary Home Worth?",
  description:
    "Get a free, data-driven valuation of your Calgary home from Jonathan Munan, CIR Realty. Real comparable sales, honest analysis, no obligation.",
  path: "/home-value",
});

const points = [
  {
    title: "Real comparables, not a formula",
    detail:
      "Online estimators guess from averages. I pull actual recent sales for homes like yours, on streets like yours, and adjust for what makes your property different.",
  },
  {
    title: "The honest number",
    detail:
      "Some agents inflate valuations to win listings. My analysis is the number I would price at if it were my own home on the line, with the reasoning shown.",
  },
  {
    title: "Yours to keep, no strings",
    detail:
      "Whether you list next month, next year, or never, the analysis is yours. Most people just want to know where they stand. That's a good enough reason.",
  },
];

export default function HomeValuePage() {
  return (
    <div>
      <ScrollTopOnMount />
      <section className="pb-20 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <HeroReveal>
                <p className="eyebrow">
                  Free Home Valuation
                </p>
                <h1 className="mt-5 max-w-2xl text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
                  What&apos;s Your
                  <br />
                  Home Worth?
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
                  Calgary&apos;s market is moving differently for every
                  property type right now. Detached values are holding while
                  condos soften, and the spread between a good price and a
                  wrong one has rarely been wider. Tell me about your home and
                  I&apos;ll send you a real, data-driven valuation within one
                  to two business days.
                </p>
              </HeroReveal>

              <div className="mt-10 border-t border-ink">
                {points.map((point, index) => (
                  <Reveal key={point.title} delay={index * 0.06}>
                    <div className="border-b border-rule py-5">
                      <h2 className="text-lg font-medium">
                        {point.title}
                      </h2>
                      <p className="mt-2 max-w-lg text-sm leading-6 text-ink-soft sm:text-base">
                        {point.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <HeroReveal delay={0.12} className="self-start border border-ink bg-white p-6 sm:p-8">
              <HomeValueForm />
            </HeroReveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
