import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { MarketTable } from "@/components/market-table";
import { ProcessSteps } from "@/components/process-steps";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = pageMetadata({
  title: "Buying a Home in Calgary",
  description:
    "Start your Calgary home search with focused real estate guidance from Jonathan Munan.",
  path: "/buying",
});

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone (optional)", name: "phone", type: "tel", optional: true },
  { label: "Price Range", name: "priceRange", type: "text" },
  { label: "Desired Location", name: "desiredLocation", type: "text" },
];

const buyingSteps = [
  {
    title: "Pre-approval first",
    detail: "Know your real budget before you fall in love with a home, and make your offers stronger.",
  },
  {
    title: "A search that fits",
    detail: "New listings sent the moment they hit, filtered to what you actually want.",
  },
  {
    title: "Honest notes on every home",
    detail: "Including the things the listing photos don't show you.",
  },
  {
    title: "An offer built on data",
    detail: "Price and terms based on what similar homes actually sold for, not the asking price.",
  },
  {
    title: "Conditions that protect you",
    detail: "Financing, inspection and condo documents reviewed before you commit.",
  },
  {
    title: "Through to possession",
    detail: "I stay on every detail until you have the keys.",
  },
];

export default function BuyingPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Buying"
      title="Find your next property"
      intro="Tell me what you're after and I'll send matching Calgary listings the moment they hit, with honest notes on each one."
      fields={fields}
    >
      <ProcessSteps
        eyebrow="How buying with me works"
        title="From pre-approval to the keys."
        steps={buyingSteps}
        aside={
          <Link href="/buyers-guide" className="btn-primary mt-8">
            Get the free buyer&apos;s guide
          </Link>
        }
      />
      <section aria-label="Calgary market" className="border-t border-rule">
        <Container className="flex flex-wrap items-center gap-12 py-20 sm:py-24">
          <div className="min-w-0 flex-[1_1_320px]">
            <p className="eyebrow">Where buyers have leverage</p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight text-balance sm:text-[42px]">
              More supply means more room to negotiate.
            </h2>
            <p className="mt-5 max-w-sm text-ink-soft">
              Condos and townhouses have the most choice right now. Detached
              homes in the stronger districts still move quickly when they are
              priced right.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_440px]">
            <MarketTable />
          </div>
        </Container>
      </section>
    </ServiceInquiryPage>
  );
}
