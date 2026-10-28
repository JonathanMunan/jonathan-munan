import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HeroReveal } from "@/components/animation/reveal";
import { ClientReviews } from "@/components/client-reviews";
import { DealCalculator } from "@/components/deal-calculator";
import { DealCheckForm } from "@/components/deal-check-form";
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

// This is the landing page for the investor ads, so the questionnaire stays
// in the first screen and everything below it backs the decision up.
export default function InvestorsPage() {
  return (
    <>
      <ScrollTopOnMount />
      <section>
        {/* On phones the questionnaire sits right under the headline; on wide
            screens it moves to its own column beside the copy. */}
        <Container className="grid gap-10 pb-20 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-10 lg:pb-24">
          <HeroReveal className="min-w-0 lg:col-start-1 lg:row-start-1">
            <p className="eyebrow">Calgary investment real estate</p>
            <h1 className="mt-5 text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              Numbers first, story second.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Answer five quick questions, leave your email, and I&apos;ll come
              back with Calgary properties that fit and the real numbers on
              each one, not just listing photos.
            </p>
          </HeroReveal>

          <HeroReveal
            delay={0.1}
            className="min-w-0 self-start border border-ink bg-white p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <InvestorQuiz />
          </HeroReveal>

          <div className="min-w-0 border-t border-ink lg:col-start-1 lg:row-start-2">
            {points.map((point) => (
              <div key={point.title} className="border-b border-rule py-5">
                <h2 className="text-lg font-medium">{point.title}</h2>
                <p className="mt-1 max-w-lg text-[15px] leading-6 text-ink-soft">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="calc-heading" className="border-t border-ink bg-paper">
        <Container className="py-20 sm:py-24">
          <p className="eyebrow">Quick cash flow check</p>
          <h2 id="calc-heading" className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Run the numbers on any property.
          </h2>
          <div className="mt-10">
            <DealCalculator />
          </div>
        </Container>
      </section>

      <section id="deal-check" aria-labelledby="check-heading" className="scroll-mt-32 border-t border-ink">
        <Container className="flex flex-wrap gap-14 py-20 sm:py-24">
          <div className="min-w-0 flex-[1_1_380px]">
            <p className="eyebrow">Free deal check</p>
            <h2 id="check-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
              Already found one? Send it to me.
            </h2>
            <p className="mt-5 max-w-md text-ink-soft">
              Paste the listing and I&apos;ll send back realistic rent, cash
              flow, cap rate, a fair price, and any red flags I find.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <DealCheckForm />
          </div>
        </Container>
      </section>

      <ClientReviews />
    </>
  );
}
