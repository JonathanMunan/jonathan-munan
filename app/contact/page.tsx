import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <PageIntro
      eyebrow="Contact"
      title="Placeholder contact page"
      description="Future content will include a simple contact form, direct contact details, and consultation-focused calls to action."
    />
  );
}
