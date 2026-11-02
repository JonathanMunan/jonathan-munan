import type { Metadata } from "next";
import Link from "next/link";
import { ClientReviews } from "@/components/client-reviews";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/layout/container";
import { ProcessSteps } from "@/components/process-steps";
import { RentEstimateForm } from "@/components/rent-estimate-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { siteConfig } from "@/config/site";
import type { Faq } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Calgary Property Management and Tenant Placement",
  description:
    "Find out what your Calgary rental should rent for, then have a licensed property manager find the tenant or manage it for you.",
  path: "/landlords",
});

const services = [
  {
    name: "Find a tenant",
    summary: "For owners who want a great tenant and are happy to take it from there.",
    items: [
      "Rent priced from comparable rentals nearby",
      "Professional photos and a listing on the major rental sites",
      "Every inquiry and showing handled for you",
      "Applicants screened: credit, income, employment and references",
      "Lease prepared under Alberta's Residential Tenancies Act",
      "Move-in inspection report and security deposit handled properly",
    ],
  },
  {
    name: "Full property management",
    summary: "Everything in tenant placement, then I run it month to month.",
    items: [
      "One point of contact for your tenant, so the calls come to me",
      "Rent collection and a monthly statement for you",
      "Repairs and maintenance coordinated with reliable trades",
      "Lease renewals, rent increases and notices done by the rules",
      "Move-out inspection, deposit return and the next tenant lined up",
      "Licensed property management through CIR Realty",
    ],
  },
];

const steps = [
  {
    title: "Get a rent estimate",
    detail: "A realistic range from comparable rentals near your property, not an online guess.",
  },
  {
    title: "Get it ready to rent",
    detail: "A walkthrough with a short list of fixes that are worth doing before photos.",
  },
  {
    title: "List and show it",
    detail: "Photos, a strong listing on the major rental sites, and every showing handled.",
  },
  {
    title: "Screen and choose",
    detail: "You see the screened applicants with my recommendation. You make the final call.",
  },
  {
    title: "Sign and move in",
    detail: "Lease, deposit and move-in inspection report, all done to Alberta's rules.",
  },
  {
    title: "Ongoing, if you want it",
    detail: "With full management, I handle rent, repairs and your tenant from here on.",
  },
];

const rules = [
  {
    title: "Security deposits",
    detail: "Capped at one month's rent and held in trust, with records you can rely on.",
  },
  {
    title: "Inspection reports",
    detail: "Required at move-in and move-out. Without them, it is hard to deduct for damage.",
  },
  {
    title: "Rent increases",
    detail: "Limited to once every 12 months on a periodic lease, with proper written notice.",
  },
  {
    title: "Licensed management",
    detail: "Managing rentals for others in Alberta takes a property management licence. I hold one.",
  },
];

const landlordFaqs: Faq[] = [
  {
    question: "What does it cost?",
    answer:
      "It depends on the service and the property. Finding a tenant is a one-time fee, and full management is a monthly fee. I'll give you a written quote before you commit to anything.",
  },
  {
    question: "Do I get to approve the tenant?",
    answer:
      "Yes. I screen every applicant and send you the strongest ones with my recommendation, but the final decision is always yours.",
  },
  {
    question: "Can you take over a property that already has a tenant?",
    answer:
      "Yes. I'll review the existing lease, the deposit records and the move-in inspection report first, so nothing falls through the cracks in the handover.",
  },
  {
    question: "Is the rent estimate really free?",
    answer:
      "Yes. You get a realistic rent range based on comparable rentals near your property, with no obligation to use my services.",
  },
];

export default function LandlordsPage() {
  return (
    <>
      <ScrollTopOnMount />
      <section>
        <Container className="grid gap-10 pb-20 pt-10 sm:pt-16 lg:grid-cols-2 lg:gap-x-14 lg:pb-24">
          <div className="min-w-0 lg:col-start-1 lg:row-start-1">
            <p className="eyebrow">For Calgary landlords</p>
            <h1 className="mt-5 text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              What should your rental rent for?
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Tell me about the property and I&apos;ll send back a realistic
              rent range from comparable rentals nearby. Then, if you want,
              I&apos;ll find the tenant or manage it for you.
            </p>
          </div>

          <div className="min-w-0 self-start border border-ink bg-white p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <h2 className="text-xl font-medium">Get a free rent estimate</h2>
            <p className="mt-1 mb-6 text-sm text-ink-soft">
              Usually back to you within one to two business days.
            </p>
            <RentEstimateForm />
          </div>

          <dl className="min-w-0 border-t border-ink lg:col-start-1 lg:row-start-2">
            {[
              ["Licensed", "Property management licence, through CIR Realty"],
              ["An owner too", "I own and run rentals myself, so I manage yours the same way"],
              ["You stay in control", "You approve the tenant and any larger repair"],
            ].map(([term, detail]) => (
              <div key={term} className="border-b border-rule py-5">
                <dt className="text-lg font-medium">{term}</dt>
                <dd className="mt-1 max-w-lg text-[15px] leading-6 text-ink-soft">{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="services-heading" className="border-t border-ink bg-paper">
        <Container className="py-20 sm:py-24">
          <p className="eyebrow">Two ways I can help</p>
          <h2
            id="services-heading"
            className="mt-4 max-w-2xl text-3xl font-medium leading-tight tracking-tight sm:text-[42px]"
          >
            Just the tenant, or the whole thing.
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <div key={service.name} className="border border-ink bg-white p-6 sm:p-8">
                <h3 className="text-2xl font-medium">{service.name}</h3>
                <p className="mt-2 text-ink-soft">{service.summary}</p>
                <ul className="mt-6 border-t border-ink">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-rule py-3">
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="mt-1 h-4 w-4 shrink-0 fill-none stroke-ash-ink"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 8.5l3 3 7-7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessSteps
        eyebrow="How it works"
        title="From empty unit to signed lease."
        steps={steps}
        tone="white"
        aside={
          <a href={siteConfig.phoneHref} className="btn-secondary mt-8">
            Call or text {siteConfig.phone}
          </a>
        }
      />

      <ProcessSteps
        eyebrow="Alberta rental rules"
        title="The rules I handle so you don't have to."
        intro="Alberta's Residential Tenancies Act has specific requirements, and getting them wrong can cost you at move-out."
        steps={rules}
      />

      <ClientReviews />

      <section aria-labelledby="landlord-faq-heading" className="border-t border-rule">
        <Container className="flex flex-wrap gap-12 py-20 sm:py-24">
          <div className="min-w-0 flex-[1_1_300px]">
            <h2 id="landlord-faq-heading" className="text-3xl font-medium tracking-tight sm:text-[38px]">
              Landlord questions
            </h2>
            <p className="mt-4 max-w-xs text-ink-soft">
              Thinking about buying another rental?{" "}
              <Link href="/investors" className="text-ink underline underline-offset-4">
                Run the numbers first
              </Link>
              .
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <FaqList items={landlordFaqs} />
          </div>
        </Container>
        <JsonLd data={faqSchema(landlordFaqs)} />
      </section>
    </>
  );
}
