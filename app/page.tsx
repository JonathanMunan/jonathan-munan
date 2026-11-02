import Image from "next/image";
import Link from "next/link";
import { HeroReveal } from "@/components/animation/reveal";
import { ClientReviews } from "@/components/client-reviews";
import { DealCalculator } from "@/components/deal-calculator";
import { DealCheckForm } from "@/components/deal-check-form";
import { FaqList } from "@/components/faq-list";
import { InvestorQuiz } from "@/components/investor-quiz";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/layout/container";
import { MarketTable } from "@/components/market-table";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/config/site";
import { posts } from "@/lib/blog";
import { faqs } from "@/lib/faqs";
import { marketSnapshot } from "@/lib/market";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: siteConfig.title,
  absoluteTitle: true,
  description: siteConfig.description,
  path: "/",
});

const proof = [
  { value: "5.0", label: "Google rating from every client who has left a review" },
  { value: "3 licences", label: "Residential, commercial and property management, so one agent covers your whole portfolio" },
  { value: "Every deal", label: "Underwritten for cap rate, cash flow and debt coverage before you tour it" },
];

const dealCheckIncludes = [
  "Realistic rent, from comparable rentals nearby",
  "Monthly cash flow at today's rates",
  "Cap rate, cash on cash return and debt coverage",
  "What the price should be, based on recent sales",
  "Red flags: condo fees, special assessments, suite legality, zoning",
];

const finderPoints = [
  {
    title: "The math before the tour",
    detail:
      "Every property I send comes with the numbers run. If it doesn't work, you'll know before you spend a Saturday on it.",
  },
  {
    title: "I'll tell you when it's a bad deal",
    detail:
      "Plenty of Calgary listings look fine and don't cash flow. I'd rather lose a sale than put you in one of them.",
  },
  {
    title: "One agent for the whole portfolio",
    detail:
      "A duplex, a small commercial building or a condo you plan to rent out, without being handed off to someone else.",
  },
];

const otherServices = [
  {
    title: "Selling",
    body: "Pricing backed by real comparables with every adjustment shown, then photos, a launch plan and negotiation focused on your net result.",
    href: "/home-value",
    cta: "Get a free home value",
  },
  {
    title: "Buying a home",
    body: "New listings as they hit, honest notes on every home, and offers built on what similar homes actually sold for.",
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
      <ProofStrip />
      <CalculatorSection />
      <DealFinderSection />
      <DealCheckSection />
      <ClientReviews />
      <MarketSignalSection />
      <OtherServicesSection />
      <AboutSection />
      <InsightsSection />
      <FaqSection />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section>
      <Container className="flex flex-wrap items-center gap-14 pb-20 pt-14 sm:pt-20 lg:pb-24">
        <HeroReveal className="min-w-0 flex-[1_1_480px]">
          <p className="eyebrow">Calgary investment real estate, by the numbers</p>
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
              <p className="font-medium">Jonathan Munan · Realtor, CIR Realty</p>
              <a
                href={siteConfig.googleReviewsHref}
                target="_blank"
                rel="noreferrer"
                className="text-ink-soft hover:text-ink"
              >
                <span className="font-mono text-ink">5.0</span> on Google ·
                five-star reviews on every platform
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
            More supply means more room to negotiate. Condos and townhouses
            have the most choice they&apos;ve had all year.
          </p>
        </HeroReveal>
      </Container>
    </section>
  );
}

function ProofStrip() {
  return (
    <section aria-label="Why investors work with me" className="border-y border-ink bg-paper">
      <Container className="grid sm:grid-cols-3">
        {proof.map((item, index) => (
          <div
            key={item.value}
            className={`py-7 sm:px-6 ${index > 0 ? "border-t border-rule sm:border-l sm:border-t-0" : ""} ${
              index === 0 ? "sm:pl-0" : ""
            }`}
          >
            <p className="font-mono text-2xl">{item.value}</p>
            <p className="mt-1 text-sm leading-6 text-ink-soft">{item.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

function CalculatorSection() {
  return (
    <section aria-labelledby="calc-heading">
      <Container className="py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Quick cash flow check</p>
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
          <p className="eyebrow">Deal finder</p>
          <h2 id="finder-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Tell me your buy box. I&apos;ll do the searching.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            Five quick questions. I&apos;ll come back with Calgary properties
            that fit, with the real numbers on each one, not just listing
            photos.
          </p>
        </div>
        <div className="min-w-0 self-start border border-ink bg-white p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <InvestorQuiz />
        </div>
        <div className="min-w-0 border-t border-ink lg:col-start-1 lg:row-start-2">
          {finderPoints.map((point) => (
            <div key={point.title} className="border-b border-rule py-5">
              <h3 className="text-lg font-medium">{point.title}</h3>
              <p className="mt-1 text-[15px] leading-6 text-ink-soft">{point.detail}</p>
            </div>
          ))}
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
          <p className="eyebrow">Free deal check</p>
          <h2 id="check-heading" className="mt-4 text-3xl font-medium leading-tight tracking-tight sm:text-[44px]">
            Found a listing? Send it to me first.
          </h2>
          <p className="mt-5 max-w-md text-ink-soft">
            Paste any Calgary listing and I&apos;ll send back a straight answer
            on whether it works as an investment. Here&apos;s what you get:
          </p>
          <ol className="mt-8 border-t border-ink">
            {dealCheckIncludes.map((item, index) => (
              <li key={item} className="flex gap-4 border-b border-rule py-3.5">
                <span className="font-mono text-[13px] leading-6 text-ash-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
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
            The Calgary Market Signal, {marketSnapshot.month}
          </h2>
          <Link href={marketSnapshot.postHref} className="underline underline-offset-4 hover:text-silver">
            Read it in four minutes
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
            Get the Market Signal by email each month. Plain language, no spam.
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
          <p className="eyebrow">About</p>
          <h2 id="about-heading" className="mt-4 text-[28px] font-medium leading-snug tracking-tight sm:text-[38px]">
            I&apos;m Jonathan Munan. I&apos;d rather show you the real numbers
            now than watch you buy the wrong property.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
            I&apos;m a Calgary real estate agent with CIR Realty, and I hold
            all three Alberta real estate licences: residential, commercial
            and property management. I own and run investment property
            myself, so I look at every deal the way you will: what it costs
            to hold, what it earns, and what could go wrong.
          </p>
          <dl className="mt-8 grid border-t border-ink sm:grid-cols-2">
            {[
              ["Licensed in", "Residential, commercial, property management"],
              ["Brokerage", "CIR Realty"],
              ["Office", siteConfig.address.display],
              ["Serving", "Calgary and area"],
            ].map(([term, detail]) => (
              <div key={term} className="border-b border-rule py-3.5 pr-4">
                <dt className="text-xs uppercase tracking-[0.08em] text-ash-ink">{term}</dt>
                <dd className="mt-1">{detail}</dd>
              </div>
            ))}
          </dl>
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
            Latest reads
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
              <span className="flex-[0_0_200px] font-mono text-[13px] leading-7 text-ash-ink">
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

function FaqSection() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-rule">
      <Container className="flex flex-wrap gap-12 py-20 sm:py-24">
        <div className="min-w-0 flex-[1_1_300px]">
          <h2 id="faq-heading" className="text-3xl font-medium tracking-tight sm:text-[38px]">
            Questions people ask
          </h2>
          <p className="mt-4 max-w-xs text-ink-soft">
            Still wondering about something? Text me at {siteConfig.phone}.
          </p>
        </div>
        <div className="min-w-0 flex-[2_1_560px]">
          <FaqList items={faqs} />
        </div>
      </Container>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}

function FinalCta() {
  return (
    <section aria-labelledby="cta-heading" className="border-t border-ink bg-paper">
      <Container className="flex flex-wrap items-center justify-between gap-10 py-20 sm:py-24">
        <div className="min-w-0 flex-[1_1_420px]">
          <h2 id="cta-heading" className="text-[32px] font-medium leading-tight tracking-tight sm:text-5xl">
            Ready to see real numbers?
          </h2>
          <p className="mt-4 max-w-md text-[17px] text-ink-soft">
            Tell me what you&apos;re looking for, or send me a listing. Either
            way you get a straight answer.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#deal-finder" className="btn-primary">
            Get deals that fit your numbers
          </a>
          <a href={siteConfig.phoneHref} className="btn-secondary">
            Call or text {siteConfig.phone}
          </a>
        </div>
      </Container>
    </section>
  );
}
