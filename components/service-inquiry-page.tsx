import {
  HeroReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/animation/reveal";
import { ContactCtaVideo } from "@/components/contact-cta-video";
import { ConsultationLink } from "@/components/consultation-link";
import { FaqList } from "@/components/faq-list";
import { InquiryForm } from "@/components/inquiry-form";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { siteConfig } from "@/config/site";
import { JsonLd } from "@/components/json-ld";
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
};

const contactDetails = [
  {
    label: "Phone",
    value: siteConfig.phone,
    href: siteConfig.phoneHref,
  },
  {
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: "Address",
    value: siteConfig.address.display,
    href: siteConfig.address.mapsHref,
  },
];


export function ServiceInquiryPage({
  eyebrow,
  title,
  fields,
  submitLabel = "Submit form",
}: ServiceInquiryPageProps) {
  return (
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <InquirySection
        eyebrow={eyebrow}
        title={title}
        fields={fields}
        submitLabel={submitLabel}
      />
      <FaqSection />
      <ContactCta />
    </div>
  );
}

function InquirySection({
  eyebrow,
  title,
  fields,
  submitLabel,
}: ServiceInquiryPageProps & { submitLabel: string }) {
  return (
    <section className="pb-44 pt-32 sm:pt-36 lg:pb-56 lg:pt-40">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.98fr_1fr] lg:gap-20">
          <div>
            <HeroReveal>
              <p className="text-xs font-bold text-white sm:text-sm">
                {eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl text-2xl font-semibold uppercase leading-none sm:text-4xl lg:text-[2.85rem]">
                {title}
              </h1>
            </HeroReveal>

            <Stagger className="mt-8 grid gap-8 sm:mt-9 sm:gap-11 lg:max-w-md">
              {contactDetails.map((detail) => (
                <StaggerItem key={detail.label}>
                  <ContactDetail {...detail} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <HeroReveal delay={0.12} className="lg:pt-1">
            <InquiryForm
              fields={fields}
              submitLabel={submitLabel}
              inquiryType={eyebrow}
            />
          </HeroReveal>
        </div>
      </Container>
    </section>
  );
}

function ContactDetail({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  const valueClassName =
    "mt-2 block break-words text-sm font-semibold leading-5 text-zinc-400 sm:text-base";

  return (
    <div>
      <p className="text-sm font-bold uppercase text-white sm:text-base">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className={`${valueClassName} transition-colors hover:text-white`}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
        >
          {value}
        </a>
      ) : (
        <p className={valueClassName}>{value}</p>
      )}
    </div>
  );
}

function FaqSection() {
  return (
    <section className="pb-36 pt-0 sm:pb-44 lg:pb-60">
      <Container>
        <Reveal className="grid gap-14 lg:grid-cols-[0.9fr_1.15fr] lg:gap-20">
          <div className="max-w-md text-center sm:mx-auto lg:mx-0 lg:text-left">
            <h2 className="text-3xl font-semibold uppercase leading-tight sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-8 max-w-xs text-base leading-7 text-zinc-400 sm:text-lg lg:mx-0">
              Clear answers about buying, selling, and investing in Calgary real
              estate.
            </p>
            <ConsultationLink className="mt-8 inline-flex bg-[#aeb7ad] px-5 py-3 text-base font-medium text-black transition-colors hover:bg-white lg:px-4 lg:py-2 lg:text-sm">
              Get in Touch
            </ConsultationLink>
          </div>
          <FaqList items={faqs} />
        </Reveal>
      </Container>
      <JsonLd data={faqSchema(faqs)} />
    </section>
  );
}

function ContactCta() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <Reveal>
          <h2 className="text-5xl font-semibold leading-none sm:text-7xl lg:text-[8.5rem]">
            Let&apos;s Work Together.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <Reveal className="lg:order-1">
            <div>
              <p className="max-w-lg text-base font-semibold leading-6 text-zinc-300">
                Get expert guidance for buying, selling, or investing in Calgary
                real estate. Let&apos;s build a strategy around your goals.
              </p>
              <ConsultationLink className="mt-6 inline-flex bg-[#aeb7ad] px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white">
                {siteConfig.consultationLabel}
              </ConsultationLink>
              <div className="mt-9 border-y border-zinc-800 py-8 lg:mt-12">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-[1.6rem] leading-tight font-semibold [overflow-wrap:anywhere] sm:text-5xl"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-3 block text-base leading-tight font-semibold text-zinc-400 [overflow-wrap:anywhere] sm:text-lg"
                >
                  {siteConfig.phone}
                </a>
              </div>
              <div className="mt-8 flex gap-8">
                {siteConfig.socialLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-semibold uppercase text-zinc-300 hover:text-white"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              <div className="mt-10">
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
                  Calgary Market Updates
                </h3>
                <NewsletterForm />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="order-first lg:order-2">
            <ContactCtaVideo
              containerClassName="flex min-h-56 items-center justify-center overflow-hidden bg-[#151819] sm:min-h-80 lg:min-h-[350px]"
              videoClassName="h-full min-h-56 w-full object-cover sm:min-h-80 lg:min-h-[350px]"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
