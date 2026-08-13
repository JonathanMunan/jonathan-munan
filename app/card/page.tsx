import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Card",
  description:
    "Save Jonathan Munan's contact details — Calgary real estate agent with CIR Realty.",
  openGraph: {
    title: "Jonathan Munan — Calgary Real Estate",
    description: "Realtor® · CIR Realty · Calgary AB",
    images: [{ url: "/card-og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

const headshot = "/headshot-square.jpg";

const actions = [
  { label: "Call", href: siteConfig.phoneHref },
  { label: "Text", href: "sms:+14038210289" },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

const links = [
  { label: "Website", href: "/" },
  ...siteConfig.socialLinks,
];

export default function CardPage() {
  return (
    <div className="bg-black text-white">
      <section className="flex min-h-[calc(100vh-80px)] items-center justify-center py-16">
        <Container className="w-full">
          <div className="mx-auto w-full max-w-sm">
            <div className="relative mx-auto h-36 w-36 overflow-hidden rounded-full border border-zinc-700">
              <Image
                src={headshot}
                alt="Jonathan Munan"
                fill
                priority
                sizes="144px"
                className="object-cover"
              />
            </div>

            <div className="mt-6 text-center">
              <h1 className="text-3xl font-semibold">{siteConfig.name}</h1>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Realtor&reg; &middot; CIR Realty &middot; Calgary AB
              </p>
            </div>

            <a
              href="/jonathan-munan.vcf"
              download
              className="mt-8 block bg-[#aeb7ad] py-3.5 text-center text-sm font-semibold uppercase tracking-[0.1em] text-black transition-colors hover:bg-white"
            >
              Save Contact
            </a>

            <div className="mt-3 grid grid-cols-3 gap-3">
              {actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="border border-zinc-700 py-3 text-center text-sm font-semibold uppercase tracking-[0.1em] text-zinc-200 transition-colors hover:border-[#aeb7ad] hover:text-[#aeb7ad]"
                >
                  {action.label}
                </a>
              ))}
            </div>

            <div className="mt-8 flex justify-center gap-8">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="mt-10 border-t border-zinc-800 pt-8">
              <h2 className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-zinc-500">
                Calgary Market Updates
              </h2>
              <NewsletterForm className="mt-4" />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
