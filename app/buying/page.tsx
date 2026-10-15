import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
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

export default function BuyingPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Buying"
      title="Find Your Next Property"
      fields={fields}
    />
  );
}
