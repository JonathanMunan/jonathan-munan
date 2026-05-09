import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";

export const metadata: Metadata = {
  title: "Buying",
};

export default function BuyingPage() {
  return (
    <PageIntro
      eyebrow="Buying"
      title="Placeholder buying page"
      description="Future content will outline the buyer journey, Calgary market guidance, and calls to action for booking a consultation."
    />
  );
}
