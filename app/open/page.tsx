import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { OpenHouseForm } from "@/components/open-house-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";

export const metadata: Metadata = {
  title: "Open House Sign-In",
  description: "Welcome! Sign in to today's open house.",
  robots: { index: false, follow: false },
  // Private sign-in link; do not inherit the site-wide canonical.
  alternates: {},
};

export default async function OpenHousePage({
  searchParams,
}: {
  searchParams: Promise<{ p?: string }>;
}) {
  const { p } = await searchParams;

  return (
    <div>
      <ScrollTopOnMount />
      <section className="pb-24 pt-12 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-md">
            <p className="eyebrow">Open house</p>
            <h1 className="mt-4 text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[48px]">
              Welcome, come on in.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              {p
                ? `Thanks for visiting ${p}. Take 20 seconds to sign in, then make yourself at home.`
                : "Take 20 seconds to sign in, then make yourself at home."}
            </p>
            <div className="mt-8 border border-ink bg-white p-6 sm:p-8">
              <OpenHouseForm property={p} />
            </div>
            <p className="mt-6 text-xs leading-5 text-ink-soft">
              Hosted by Jonathan Munan, Realtor, CIR Realty. Your info stays
              with me. No spam, ever.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
