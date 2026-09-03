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
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <section className="pb-24 pt-28 sm:pt-32">
        <Container>
          <div className="mx-auto max-w-md">
            <p className="text-xs font-bold text-white sm:text-sm">
              Open House
            </p>
            <h1 className="mt-3 text-3xl font-semibold uppercase leading-none sm:text-4xl">
              Welcome, come
              <br />
              on in
            </h1>
            <p className="mt-4 text-base leading-7 text-zinc-400">
              {p
                ? `Thanks for visiting ${p}. Take 20 seconds to sign in, then make yourself at home.`
                : "Take 20 seconds to sign in, then make yourself at home."}
            </p>
            <div className="mt-8">
              <OpenHouseForm property={p} />
            </div>
            <p className="mt-6 text-xs leading-5 text-zinc-400">
              Hosted by Jonathan Munan, Realtor, CIR Realty. Your info stays
              with me; no spam, ever.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
