import Image from "next/image";
import Link from "next/link";
import { HeroReveal } from "@/components/animation/reveal";
import { ClientReviews } from "@/components/client-reviews";
import { DealCalculator } from "@/components/deal-calculator";
import { DealCheckForm } from "@/components/deal-check-form";
import { InvestorQuiz } from "@/components/investor-quiz";
import { Container } from "@/components/layout/container";
import { MarketTable } from "@/components/market-table";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/config/site";
import { posts } from "@/lib/blog";
import { marketSnapshot } from "@/lib/market";
import { finderParagraph } from "@/lib/copy";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.title,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

const dealCheckIncludes = [
  "Realistic rent, from comparable rentals nearby",
  "Monthly cash flow at today's rates",
  "Cap rate, cash on cash return and debt coverage",
  "What the price should be, based on recent sales",
  "Red flags: condo fees, special assessments, suite legality, zoning",
];

const otherServices = [
  {
    title: "Selling",
    body: "A price based on recent sales nearby, with every adjustment shown. Then photos, marketing and negotiating.",
    href: "/home-value",
    cta: "Get a free home value",
  },
  {
    title: "Buying a home",
    body: "New listings as soon as they hit, my take on each one, and offers based on what similar homes sold for.",
    href: "/buyers-guide",
    cta: "Free buyer's guide",
  },
  {
    title: "Renting out a property",
    body: "Find out what it should rent for, then have me manage it for you, from finding the tenant to the monthly statement.",
    href: "/landlords",
    cta: "Get a free rent estimate",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <CalculatorSection />
      <DealFinderSection />
      <DealCheckSection />
      <ClientReviews />
      <MarketSignalSection />
      <OtherServicesSection />
      <AboutSection />
      <InsightsSection />
    </>
  );
}

function Hero() {
  return (
    <section>
      <Container className="flex flex-wrap items-center gap-14 pb-20 pt-14 sm:pt-20 lg:pb-24">
        <HeroReveal className="min-w-0 flex-[1_1_480px]">
          <h1 className="mt-5 text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[56px] lg:text-[64px]">
            Know if it cash flows before you tour it.
          </h1>
          <p className="mt-6 max-w-[520px] text-lg leading-relaxed text-ink-soft">
            I run the cap rate, cash flow and debt coverage on every property I
            send you. If a deal doesn&apos;t work, you&apos;ll hear it from me
            first.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#deal-finder" className="btn-primary">
              Get deals that fit your numbers
            </a>
            <a href="#deal-check" className="btn-secondary">
              Send me a listing to check
            </a>
          </div>
          <div className="mt-8 flex items-center gap-3.5">
            <Image
              src="/headshot-square.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border border-ink object-cover"
            />
            <div className="text-sm leading-5">
              <p className="font-medium">Jonathan Munan · Real estate agent, CIR Realty</p>
              <a
                href={siteConfig.googleReviewsHref}
                target="_blank"
                rel="noreferrer"
                className="text-ink-soft hover:text-ink"
              >
                <span className="font-mono text-ink">5.0</span> on Google
              </a>
            </div>
          </div>
        </HeroReveal>

        <HeroReveal delay={0.1} className="min-w-0 flex-[1_1_440px]">
          <MarketTable
            title="Where Calgary buyers have leverage"
            linkLabel="What this means for investors"
          />
          <p className="mt-3 text-sm leading-6 text-ink-soft">
            More listings means more room to negotiate, especially on condos
            and townhouses.
          </p>
        </HeroReveal>
      </Container>
    </section>
  );
}

function CalculatorSection() {
  return (
    <section aria-labelledby="calc-heading">
      <Container className="py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 id="calc-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Most Calgary listings don&apos;t cash flow. Here&apos;s why.
          </h2>
          <p className="mt-5 text-ink-soft">
            Plug in any property. At 20% down and today&apos;s rates, most of
            the market comes out negative. My job is finding the ones that
            don&apos;t.
          </p>
        </div>
        <div className="mt-10">
          <DealCalculator />
        </div>
      </Container>
    </section>
  );
}

function DealFinderSection() {
  return (
    <section id="deal-finder" aria-labelledby="finder-heading" className="scroll-mt-32 border-t border-ink">
      {/* Phones get the questionnaire straight after the heading. */}
      <Container className="grid gap-10 py-20 sm:py-24 lg:grid-cols-2 lg:gap-x-14">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <h2 id="finder-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Tell me what you&apos;re looking for. I&apos;ll do the searching.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            Five quick questions. I&apos;ll send you Calgary properties that
            fit, with the numbers run on each one.
          </p>
        </div>
        <div className="min-w-0 self-start border border-ink bg-white p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <InvestorQuiz />
        </div>
        <div className="min-w-0 border-t border-ink lg:col-start-1 lg:row-start-2">
          <p className="py-5 text-[15px] leading-6 text-ink-soft">
            {finderParagraph}
          </p>
        </div>
      </Container>
    </section>
  );
}

function DealCheckSection() {
  return (
    <section id="deal-check" aria-labelledby="check-heading" className="scroll-mt-32 border-y border-rule bg-paper">
      <Container className="flex flex-wrap gap-14 py-20 sm:py-24">
        <div className="min-w-0 flex-[1_1_380px]">
          <h2 id="check-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Found a listing? Send it to me first.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            Paste any Calgary listing and I&apos;ll tell you if it works as a
            rental. You&apos;ll get:
          </p>
          <ol className="mt-8 border-t border-ink">
            {dealCheckIncludes.map((item) => (
              <li key={item} className="border-b border-rule py-3.5">
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <DealCheckForm />
        </div>
      </Container>
    </section>
  );
}

function MarketSignalSection() {
  return (
    <section aria-labelledby="signal-heading" className="bg-ink text-white">
      <Container className="py-16 sm:py-20">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="signal-heading" className="text-[22px] font-medium">
            Calgary market update, {marketSnapshot.month}
          </h2>
          <Link href={marketSnapshot.postHref} className="underline underline-offset-4 hover:text-silver">
            Read the full update
          </Link>
        </div>
        <div className="mt-9 grid gap-px border border-[#3c4244] bg-[#3c4244] sm:grid-cols-2 lg:grid-cols-4">
          {marketSnapshot.stats.map((stat) => (
            <div key={stat.label} className="bg-ink p-6">
              <p className="font-mono text-[34px] leading-tight">{stat.value}</p>
              <p className="mt-1 text-sm text-silver">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 max-w-xl">
          <p className="text-sm text-silver">
            Get it by email once a month.
          </p>
          <NewsletterForm className="mt-3" tone="dark" />
        </div>
      </Container>
    </section>
  );
}

function OtherServicesSection() {
  return (
    <section aria-labelledby="services-heading">
      <Container className="py-20 sm:py-24">
        <h2 id="services-heading" className="text-3xl font-medium tracking-tight sm:text-[38px]">
          Selling, buying or renting out?
        </h2>
        <div className="mt-8 border-t border-ink">
          {otherServices.map((service) => (
            <div
              key={service.title}
              className="flex flex-wrap items-baseline gap-x-8 gap-y-3 border-b border-rule py-7"
            >
              <h3 className="flex-[0_0_220px] text-[22px] font-medium">{service.title}</h3>
              <p className="min-w-0 flex-[1_1_420px] text-ink-soft">{service.body}</p>
              <Link href={service.href} className="font-medium underline underline-offset-4">
                {service.cta}
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-32 border-t border-rule">
      <Container className="flex flex-wrap items-start gap-14 py-20 sm:py-24">
        <Image
          src="/headshot-portrait.jpg"
          alt="Jonathan Munan"
          width={942}
          height={1000}
          sizes="(max-width: 640px) 100vw, 320px"
          className="w-full max-w-[320px] border border-ink object-cover"
        />
        <div className="min-w-0 flex-[1_1_480px]">
          <h2 id="about-heading" className="mt-4 text-[28px] font-medium leading-snug tracking-tight sm:text-[38px]">
            About me
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
            I&apos;m a real estate agent with CIR Realty in Calgary. I&apos;m
            licensed in residential, commercial and property management, and
            I own a few rentals myself, so I look at every property by what it
            costs to hold and what it earns. You&apos;re welcome to disagree
            with me.
          </p>
        </div>
      </Container>
    </section>
  );
}

function InsightsSection() {
  return (
    <section aria-labelledby="insights-heading" className="border-t border-rule">
      <Container className="py-20 sm:py-24">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="insights-heading" className="text-3xl font-medium tracking-tight sm:text-[38px]">
            Market updates and guides
          </h2>
          <Link href="/blog" className="font-medium underline underline-offset-4">
            All market data and guides
          </Link>
        </div>
        <div className="mt-6 border-t border-ink">
          {posts.slice(0, 4).map((post) => (
            <Link
              key={post.meta.slug}
              href={`/blog/${post.meta.slug}`}
              className="group flex flex-wrap gap-x-8 gap-y-1 border-b border-rule py-5"
            >
              <span className="flex-[0_0_200px] text-[13px] leading-7 text-ash-ink">
                {post.meta.tag}
              </span>
              <span className="min-w-0 flex-[1_1_400px] text-lg font-medium group-hover:underline group-hover:underline-offset-4">
                {post.meta.title}
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
