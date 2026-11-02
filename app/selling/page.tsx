import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ProcessSteps } from "@/components/process-steps";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = pageMetadata({
  title: "Selling Your Calgary Home",
  description:
    "Request a Calgary home evaluation and get strategic selling guidance from Jonathan Munan.",
  path: "/selling",
});

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone (optional)", name: "phone", type: "tel", optional: true },
  { label: "Address", name: "address", type: "text", fullWidth: true },
];

const pricingSteps = [
  {
    title: "Pull every comparable",
    detail:
      "Every sale, expired listing and active competitor like yours from the last six months.",
  },
  {
    title: "Adjust line by line",
    detail:
      "Size, age, basement, garage, lot and timing, each with its own dollar adjustment you can see.",
  },
  {
    title: "Read the competition",
    detail:
      "What buyers will see next to your home this month, including new builds and their incentives.",
  },
  {
    title: "You pick the strategy",
    detail:
      "Three pricing options with the trade-offs laid out plainly. The decision is yours.",
  },
];

const listingSteps = [
  {
    title: "Professional photos and a virtual tour",
    detail: "Shot after the home is ready, and you approve every image before anything goes online.",
  },
  {
    title: "Measured to the Alberta standard",
    detail: "Every listing is measured to the Residential Measurement Standard, so the square footage holds up.",
  },
  {
    title: "A listing written to sell",
    detail: "A description built around what buyers in your price range actually care about.",
  },
  {
    title: "Exposure where buyers look",
    detail: "MLS, realtor.ca and the major portals, plus targeted digital marketing.",
  },
  {
    title: "Showings on your terms",
    detail: "Booked appointments you approve, with feedback from buyers' agents after each one.",
  },
  {
    title: "Negotiation through possession",
    detail: "Offers reviewed with the numbers, conditions managed, and I stay on it until the keys change hands.",
  },
];

export default function SellingPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Selling"
      title="Request a home evaluation"
      intro="Find out what your home would sell for today, from real comparable sales with every adjustment shown. Free, with no obligation."
      fields={fields}
    >
      <ProcessSteps
        eyebrow="How I price a home"
        title="Overpriced homes sit. Here's how I find the number that works."
        intro="The homes that start too high usually end up selling for less than if they had priced right from day one."
        steps={pricingSteps}
        aside={
          <Link href="/home-value" className="btn-primary mt-8">
            Get a free home value
          </Link>
        }
      />
      <ProcessSteps
        eyebrow="When you list with me"
        title="What's included."
        steps={listingSteps}
        tone="white"
      />
    </ServiceInquiryPage>
  );
}
