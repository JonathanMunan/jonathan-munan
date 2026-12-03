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
      "Online estimates guess from averages. I use recent sales of homes like yours and adjust for what's different.",
  },
  {
    title: "The price I'd list at",
    detail:
      "Not a high number to win your listing. It's what I'd ask if it were my home, with the math shown.",
  },
  {
    title: "No strings",
    detail: "List next month, next year or never. A lot of people just want to know.",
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
                <h1 className="mt-5 max-w-2xl text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
                  What&apos;s your home worth?
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
                  Tell me about your home and I&apos;ll send you a value
                  based on recent sales nearby, usually within one or two
                  business days.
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
