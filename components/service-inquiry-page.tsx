import type { ReactNode } from "react";
import { HeroReveal } from "@/components/animation/reveal";
import { ClientReviews } from "@/components/client-reviews";
import { FaqList } from "@/components/faq-list";
import { InquiryForm } from "@/components/inquiry-form";
import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/layout/container";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { siteConfig } from "@/config/site";
import { faqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/structured-data";

export type InquiryField = {
  label: string;
  name: string;
  type?: "text" | "email" | "tel";
  kind?: "input" | "textarea";
  fullWidth?: boolean;
  optional?: boolean;
};

export type ServiceInquiryPageProps = {
  eyebrow: string;
  title: string;
  fields: InquiryField[];
  submitLabel?: string;
  // Optional lead paragraph under the headline.
  intro?: string;
  // Page-specific sections shown between the form and the reviews.
  children?: ReactNode;
};

const contactDetails = [
  { label: "Phone", value: siteConfig.phone, href: siteConfig.phoneHref },
  { label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Office", value: siteConfig.address.display, href: siteConfig.address.mapsHref },
];

export function ServiceInquiryPage({
  eyebrow,
  title,
  fields,
  submitLabel = "Submit form",
  intro,
  children,
}: ServiceInquiryPageProps) {
  return (
    <>
      <ScrollTopOnMount />
      <section>
        <Container className="flex flex-wrap gap-14 pb-20 pt-12 sm:pt-16 lg:pb-24">
          <HeroReveal className="min-w-0 flex-[1_1_380px]">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-5 text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              {title}
            </h1>
            {intro ? (
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{intro}</p>
            ) : null}
            <dl className="mt-10 border-t border-ink">
              {contactDetails.map((detail) => (
                <div key={detail.label} className="border-b border-rule py-4">
                  <dt className="text-xs uppercase tracking-[0.08em] text-ash-ink">{detail.label}</dt>
                  <dd className="mt-1">
                    <a
                      href={detail.href}
                      className="break-words font-mono hover:underline hover:underline-offset-4"
                      target={detail.href.startsWith("http") ? "_blank" : undefined}
                      rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {detail.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </HeroReveal>

          <HeroReveal
            delay={0.1}
            className="min-w-0 flex-[1_1_480px] self-start border border-ink bg-white p-6 sm:p-8"
          >
            <InquiryForm fields={fields} submitLabel={submitLabel} inquiryType={eyebrow} />
          </HeroReveal>
        </Container>
      </section>

      {children}

      <ClientReviews />

      <section aria-labelledby="faq-heading" className="border-t border-rule">
        <Container className="flex flex-wrap gap-12 py-20 sm:py-24">
          <div className="min-w-0 flex-[1_1_300px]">
            <h2 id="faq-heading" className="text-3xl font-medium tracking-tight sm:text-[38px]">
              Questions people ask
            </h2>
            <p className="mt-4 max-w-xs text-ink-soft">
              Still wondering about something? Text me at {siteConfig.phone}.
            </p>
          </div>
          <div className="min-w-0 flex-[2_1_560px]">
            <FaqList items={faqs} />
          </div>
        </Container>
        <JsonLd data={faqSchema(faqs)} />
      </section>
    </>
  );
}
