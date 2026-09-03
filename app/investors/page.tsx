import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HeroReveal, Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/layout/container";
import { InvestorQuiz } from "@/components/investor-quiz";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";

export const metadata: Metadata = pageMetadata({
  title: "Calgary Investment Property",
  description:
    "Tell me what you're looking for and I'll send Calgary investment properties that fit, with the actual numbers run on each one.",
  path: "/investors",
});

const points = [
  {
    title: "The math before the tour",
    detail:
      "Cap rate, cash on cash return, and debt service coverage on every property I send you. If a deal doesn't work, you'll know before you spend a Saturday on it.",
  },
  {
    title: "I'll tell you when it's a bad deal",
    detail:
      "Plenty of Calgary listings look fine and don't cash flow. I'd rather lose a sale than put you in one of them.",
  },
  {
    title: "Residential, commercial, and rental management",
    detail:
      "I hold all three licenses, so I can look at a duplex, a small commercial building, or a condo you plan to rent out without handing you off to someone else.",
  },
];

export default function InvestorsPage() {
  return (
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <section className="pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-x-20 lg:gap-y-14">
            <HeroReveal className="lg:col-start-1 lg:row-start-1">
              <p className="text-xs font-bold text-white sm:text-sm">
                Calgary Investment Real Estate
              </p>
              <h1 className="mt-4 max-w-2xl text-3xl font-semibold uppercase leading-none sm:text-5xl lg:text-6xl">
                Numbers first,
                <br />
                story second
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
                Answer five quick questions, leave your email, and I&apos;ll
                come back with Calgary properties that fit and the real numbers
                on each one, not just listing photos.
              </p>
            </HeroReveal>

            <HeroReveal
              delay={0.12}
              className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:pt-1"
            >
              <InvestorQuiz />
            </HeroReveal>

            <div className="grid gap-8 lg:col-start-1 lg:row-start-2">
              {points.map((point, index) => (
                <Reveal key={point.title} delay={index * 0.06}>
                  <div>
                    <h2 className="text-sm font-bold uppercase text-white sm:text-base">
                      {point.title}
                    </h2>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-zinc-400 sm:text-base">
                      {point.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
