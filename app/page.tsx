import Image from "next/image";
import Link from "next/link";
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
      <Container className="flex flex-wrap items-center gap-14 pb-16 pt-12 sm:pt-16 lg:pb-20">
        <div className="min-w-0 flex-[1_1_480px]">
          <div className="flex items-center gap-5">
            <Image
              src="/headshot-square.jpg"
              alt="Jonathan Munan"
              width={96}
              height={96}
              priority
              className="h-20 w-20 shrink-0 rounded-full border border-ink object-cover sm:h-24 sm:w-24"
            />
            <div className="min-w-0">
              <h1 className="text-[34px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-[52px]">
                Jonathan Munan
              </h1>
              <p className="mt-1 text-lg leading-snug text-ink-soft sm:text-xl">
                Real estate agent with CIR Realty in Calgary
              </p>
            </div>
          </div>
          <p className="mt-8 max-w-[520px] text-lg leading-relaxed text-ink-soft">
            Investment property, selling, buying and property management.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#deal-finder" className="btn-primary">
              Find investment properties
            </a>
            <a href={siteConfig.phoneHref} className="btn-secondary">
              Call or text {siteConfig.phone}
            </a>
          </div>
          <a
            href={siteConfig.googleReviewsHref}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block text-sm text-ink-soft hover:text-ink"
          >
            <span className="font-mono text-ink">5.0</span> on Google
          </a>
        </div>
        <div className="min-w-0 flex-[1_1_440px]">
          <MarketTable linkLabel="What this means for investors" />
        </div>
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
            Cash flow calculator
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
            Find investment properties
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
            Free deal check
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
      <Container className="flex flex-wrap items-start gap-x-14 gap-y-6 py-20 sm:py-24">
        <h2 id="about-heading" className="min-w-0 flex-[1_1_260px] text-3xl font-medium tracking-tight sm:text-[38px]">
          About me
        </h2>
        <div className="min-w-0 flex-[2_1_520px] space-y-5 text-[17px] leading-relaxed text-ink-soft">
          <p>
            I&apos;m a Calgary real estate agent with CIR Realty. I work with
            buyers, sellers, investors and landlords, and I also manage
            rentals. I own a few rentals myself, so I&apos;m usually dealing
            with a lot of the same things my clients are.
          </p>
          <p>
            I worked in investments before I got into real estate, so I tend
            to start with the numbers. I&apos;ll tell you what I think a place
            is worth, what it might cost you over time and whether I&apos;d buy
            it. You&apos;re welcome to disagree with me. Plenty of good
            decisions don&apos;t come down to math.
          </p>
          <p>
            I try to be easy to work with. I&apos;ll tell you what I know, and
            I won&apos;t pressure you. If you&apos;re starting to think about a
            move, I&apos;m happy to chat with no commitment, even if you&apos;re
            a year or two away.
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
