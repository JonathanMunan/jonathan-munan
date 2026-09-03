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
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <section className="pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div>
              <HeroReveal>
                <p className="text-xs font-bold text-white sm:text-sm">
                  Free Guide
                </p>
                <h1 className="mt-4 max-w-2xl text-3xl font-semibold uppercase leading-none sm:text-5xl lg:text-6xl">
                  The Calgary
                  <br />
                  Buyer&apos;s Guide
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
                  Every step, every cost, and every decision between
                  &quot;maybe we should buy&quot; and getting the keys.
                  Written in plain language, no jargon, no fluff.
                </p>
              </HeroReveal>

              <Reveal className="mt-10 grid gap-6">
                {contents.map((item) => (
                  <div
                    key={item.title}
                    className="border-l-2 border-[#aeb7ad] pl-5"
                  >
                    <h2 className="text-sm font-bold uppercase tracking-[0.06em]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 max-w-md text-sm leading-6 text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>

            <HeroReveal delay={0.12}>
              <div className="border border-zinc-800 p-7 sm:p-9 lg:mt-16">
                <h2 className="text-xl font-semibold uppercase leading-tight sm:text-2xl">
                  Get the guide
                </h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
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
