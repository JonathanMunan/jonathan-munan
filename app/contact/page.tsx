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
  { label: "First name", name: "firstName", type: "text" },
  { label: "Last name", name: "lastName", type: "text" },
  { label: "Email", name: "email", type: "email" },
  { label: "Phone (optional)", name: "phone", type: "tel", optional: true },
  { label: "Message", name: "message", kind: "textarea", fullWidth: true },
];

export default function ContactPage() {
  return (
    <ServiceInquiryPage
      eyebrow="Contact"
      title="Contact"
      intro="Send me a note or text me at (587) 316-9086."
      fields={fields}
    />
  );
}
