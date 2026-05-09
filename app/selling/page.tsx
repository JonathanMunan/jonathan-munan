import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Selling",
};

export default function SellingPage() {
  return (
    <PageIntro
      eyebrow="Selling"
      title="Placeholder selling page"
      description="Future content will cover listing strategy, preparation, marketing, and next steps for Calgary homeowners."
    />
  );
}
