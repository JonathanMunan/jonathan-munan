import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageIntro } from "@/components/layout/page-intro";
import { Section } from "@/components/layout/section";

export default function Home() {
  return (
    <>
      <PageIntro
        eyebrow="Calgary Real Estate"
        title="Placeholder home page"
        description="This page will become the main landing experience. The current content is intentionally minimal while the shared site architecture is established."
      />
      <Section tone="muted">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            {["Buying", "Selling", "Contact"].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                className="border border-black/10 bg-white p-6 transition-colors hover:border-black/30"
              >
                <h2 className="text-xl font-semibold text-zinc-950">{label}</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  Placeholder section for future page content.
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
