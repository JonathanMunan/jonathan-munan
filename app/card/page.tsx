import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import { LogoMark } from "@/components/layout/logo";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Card",
  description:
    "Save contact details for Jonathan Munan, Calgary real estate agent with CIR Realty.",
  path: "/card",
  image: "/card-og.png",
});

const headshot = "/headshot-square.jpg";

const actions = [
  { label: "Call", href: siteConfig.phoneHref },
  { label: "Text", href: `sms:${siteConfig.phoneE164}` },
  { label: "Email", href: `mailto:${siteConfig.email}` },
];

const links = [{ label: "Website", href: "/" }, ...siteConfig.socialLinks];

// The page a QR code or tap-to-share opens: one screen, save the contact.
export default function CardPage() {
  return (
    <section className="flex min-h-[calc(100svh-104px)] items-center justify-center py-14">
      <Container className="w-full">
        <div className="mx-auto w-full max-w-sm">
          <div className="border border-ink bg-white">
            <div className="flex items-center justify-between border-b border-ink bg-paper px-5 py-3">
              <LogoMark className="h-[18px] w-[25px]" />
              <span className="font-mono text-xs text-ash-ink">CIR Realty · Calgary</span>
            </div>
            <div className="px-6 pb-7 pt-8 text-center">
              <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full border border-ink">
                <Image
                  src={headshot}
                  alt="Jonathan Munan"
                  fill
                  priority
                  sizes="128px"
                  className="object-cover"
                />
              </div>
              <h1 className="mt-5 text-[28px] font-medium tracking-tight">{siteConfig.name}</h1>
              <p className="mt-1 text-sm text-ink-soft">Realtor, CIR Realty</p>
              <p className="mt-0.5 text-sm text-ink-soft">
                Residential · Commercial · Property management
              </p>

              <a href="/jonathan-munan.vcf" download className="btn-primary mt-7 w-full">
                Save contact
              </a>
              <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                {actions.map((action) => (
                  <a key={action.label} href={action.href} className="btn-secondary px-0">
                    {action.label}
                  </a>
                ))}
              </div>
              <p className="mt-5 font-mono text-sm">
                <a href={siteConfig.phoneHref} className="hover:underline">
                  {siteConfig.phone}
                </a>
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-7 text-sm">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                className="underline underline-offset-4 hover:text-ink-soft"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-10 border-t border-ink pt-7">
            <h2 className="text-center text-lg font-medium">The Calgary Market Signal</h2>
            <p className="mt-1 text-center text-sm text-ink-soft">
              Plain-language market numbers, once a month.
            </p>
            <NewsletterForm className="mt-4" />
          </div>
        </div>
      </Container>
    </section>
  );
}
