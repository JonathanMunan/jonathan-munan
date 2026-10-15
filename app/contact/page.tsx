import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import {
  ServiceInquiryPage,
  type InquiryField,
} from "@/components/service-inquiry-page";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Jonathan Munan for Calgary real estate buying, selling, and investment guidance.",
  path: "/contact",
});

const fields: InquiryField[] = [
  { label: "First Name", name: "firstName", type: "text" },
  { label: "Last Name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone (optional)", name: "phone", type: "tel", optional: true },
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
