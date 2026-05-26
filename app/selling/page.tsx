import type { Metadata } from "next";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = {
  title: { absolute: "Jonathan Munan | Calgary Real Estate Agent" },
  description:
    "Request a Calgary home evaluation and get strategic selling guidance from Jonathan Munan.",
};

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone", name: "phone", type: "tel" },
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
