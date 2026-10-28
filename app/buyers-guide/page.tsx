import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { HeroReveal, Reveal } from "@/components/animation/reveal";
import { BuyersGuideForm } from "@/components/buyers-guide-form";
import { Container } from "@/components/layout/container";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";

export const metadata: Metadata = pageMetadata({
  title: "Free Calgary Buyer's Guide",
  description:
    "Every step, every cost, and every decision between 'maybe we should buy' and getting the keys. A free plain-language guide to buying a home in Calgary.",
  path: "/buyers-guide",
});

const contents = [
  {
    title: "The process, start to keys",
    detail:
      "The seven steps from pre-approval to possession day, and how long each actually takes.",
  },
  {
    title: "What it actually costs",
    detail:
      "Every fee with real dollar ranges, why Alberta buyers skip the land transfer tax, and the first-time buyer programs worth knowing.",
  },
  {
    title: "Conditions: your safety net",
    detail:
      "Financing, inspection, and condo document review explained, plus when each one saves you from a bad buy.",
  },
  {
    title: "Five mistakes I see buyers make",
    detail: "So you can skip the expensive lessons other people paid for.",
  },
];

export default function BuyersGuidePage() {
  return (
    <div>
      <ScrollTopOnMount />
      <section className="pb-20 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <HeroReveal>
                <p className="eyebrow">
                  Free Guide
                </p>
                <h1 className="mt-5 max-w-2xl text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
                  The Calgary
                  <br />
                  Buyer&apos;s Guide
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
                  Every step, every cost, and every decision between
                  &quot;maybe we should buy&quot; and getting the keys.
                  Written in plain language, no jargon, no fluff.
                </p>
              </HeroReveal>

              <Reveal className="mt-10 grid gap-6">
                {contents.map((item) => (
                  <div
                    key={item.title}
                    className="border-t border-ink pt-4"
                  >
                    <h2 className="text-lg font-medium">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 max-w-md text-sm leading-6 text-ink-soft">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>

            <HeroReveal delay={0.12}>
              <div className="border border-ink bg-white p-7 sm:p-9 lg:mt-16">
                <h2 className="text-2xl font-medium leading-tight">
                  Get the guide
                </h2>
                <p className="mt-3 text-sm leading-6 text-ink-soft">
                  Free, instant, and yours to keep. Tell me where to send it:
                </p>
                <div className="mt-6">
                  <BuyersGuideForm />
                </div>
              </div>
            </HeroReveal>
          </div>
        </Container>
      </section>
    </div>
  );
}
