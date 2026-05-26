import type { Metadata } from "next";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = {
  title: { absolute: "Jonathan Munan | Calgary Real Estate Agent" },
  description:
    "Contact Jonathan Munan for Calgary real estate buying, selling, and investment guidance.",
};

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone", name: "phone", type: "tel" },
  { label: "Message", name: "message", kind: "textarea", fullWidth: true },
];

export default function ContactPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Contact"
      title="Speak With A Real Estate Expert"
      fields={fields}
    />
  );
}
