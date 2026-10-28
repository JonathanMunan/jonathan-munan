import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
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

export default function SellingPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Selling"
      title="Request A Home Evaluation"
      fields={fields}
    />
  );
}
