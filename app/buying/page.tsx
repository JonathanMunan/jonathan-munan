import type { Metadata } from "next";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = {
  title: { absolute: "Jonathan Munan | Calgary Real Estate Agent" },
  description:
    "Start your Calgary home search with focused real estate guidance from Jonathan Munan.",
};

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone", name: "phone", type: "tel" },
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
