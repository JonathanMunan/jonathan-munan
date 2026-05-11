import Link from "next/link";
import {
  HeroReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/animation/reveal";
import { FaqList } from "@/components/faq-list";
import { Container } from "@/components/layout/container";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { siteConfig } from "@/config/site";

export type InquiryField = {
  label: string;
  name: string;
  type?: "text" | "email" | "tel";
  kind?: "input" | "textarea";
  fullWidth?: boolean;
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
    value: "2225 15 St SE, Calgary AB",
    href: "https://maps.app.goo.gl/HbhRp2oLqnwb2xdMA",
  },
];

const faqs = [
  {
    question: "Do I need mortgage pre-approval before starting a home search?",
    answer:
      "Pre-approval is strongly recommended before viewing properties. It defines your true budget, strengthens your offer, and helps move quickly when the right home appears. I can guide you through the pre-approval step before we begin active showings.",
  },
  {
    question: "How do you determine the right listing price for a property?",
    answer:
      "Pricing is based on current market data, comparable sales, property condition, and neighborhood trends. I prepare a detailed pricing analysis so your property is positioned to attract demand while protecting your value.",
  },
  {
    question: "What marketing is included when selling with you?",
    answer:
      "My marketing strategy includes professional photography, strong listing copy, digital exposure, targeted online promotion, and positioning strategy. The goal is maximum visibility and standout presentation to attract qualified buyers.",
  },
  {
    question: "Do you work with real estate investors?",
    answer:
      "Yes. I support investors with rental and ROI analysis, cash-flow projections, market trend insight, and property sourcing. Every investment decision is evaluated with a numbers-first approach and long-term strategy.",
  },
  {
    question: "What is it like to work with you during the process?",
    answer:
      "You can expect clear communication, step-by-step guidance, and strategic advice from start to finish. I keep you informed, explain every decision, and negotiate in your best interest so you can move forward with confidence.",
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
            <HeroReveal offset={0}>
              <p className="text-xs font-bold text-white sm:text-sm">
                {eyebrow}
              </p>
              <h1 className="mt-4 max-w-3xl text-2xl font-semibold uppercase leading-none sm:text-4xl lg:text-[2.85rem]">
                {title}
              </h1>
            </HeroReveal>

            <Stagger className="mt-8 grid gap-8 sm:mt-9 sm:gap-11 lg:max-w-md">
              {contactDetails.map((detail) => (
                <StaggerItem key={detail.label} offset={0}>
                  <ContactDetail {...detail} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>

          <HeroReveal delay={0.12} offset={0} className="lg:pt-1">
            <InquiryForm fields={fields} submitLabel={submitLabel} />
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
    "mt-2 block text-sm font-semibold leading-5 text-zinc-400 sm:text-base";

  return (
    <div>
      <h2 className="text-sm font-bold uppercase text-white sm:text-base">
        {label}
      </h2>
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

function InquiryForm({
  fields,
  submitLabel,
}: {
  fields: InquiryField[];
  submitLabel: string;
}) {
  return (
    <form className="grid grid-cols-2 gap-x-6 gap-y-7 sm:gap-x-8 sm:gap-y-8">
      {fields.map((field) => (
        <label
          key={field.name}
          className={field.fullWidth ? "col-span-2 block" : "block"}
        >
          <span className="text-sm font-bold uppercase text-white sm:text-base">
            {field.label}
          </span>
          <FieldControl field={field} />
        </label>
      ))}
      <button
        type="submit"
        suppressHydrationWarning
        className="col-span-2 mt-1 h-11 bg-[#aeb7ad] text-sm font-medium text-black transition-colors hover:bg-white sm:h-[46px] sm:text-base"
      >
        {submitLabel}
      </button>
    </form>
  );
}

function FieldControl({ field }: { field: InquiryField }) {
  const className =
    "mt-3 w-full rounded bg-[#1d1d1d] px-4 text-sm text-white outline-none transition-colors focus:bg-zinc-800 focus:ring-2 focus:ring-[#aeb7ad]";

  if (field.kind === "textarea") {
    return (
      <textarea
        name={field.name}
        rows={4}
        suppressHydrationWarning
        className={`${className} min-h-30 resize-y py-3`}
      />
    );
  }

  return (
    <input
      type={field.type ?? "text"}
      name={field.name}
      autoComplete={field.name === "email" ? "email" : "off"}
      suppressHydrationWarning
      className={`${className} h-12 sm:h-[48px]`}
    />
  );
}

function FaqSection() {
  return (
    <section className="pb-36 pt-0 sm:pb-44 lg:pb-60">
      <Container>
        <Reveal
          offset={0}
          className="grid gap-14 lg:grid-cols-[0.9fr_1.15fr] lg:gap-20"
        >
          <div className="max-w-md text-center sm:mx-auto lg:mx-0 lg:text-left">
            <h2 className="text-3xl font-semibold uppercase leading-tight sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-8 max-w-xs text-base leading-7 text-zinc-400 sm:text-lg lg:mx-0">
              Clear answers about buying, selling, and investing in Calgary real
              estate.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-[#aeb7ad] px-5 py-3 text-base font-medium text-black transition-colors hover:bg-white lg:px-4 lg:py-2 lg:text-sm"
            >
              Contact us
            </Link>
          </div>
          <FaqList items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="pb-16 sm:pb-20">
      <Container>
        <Reveal offset={0}>
          <h2 className="text-5xl font-semibold leading-none sm:text-7xl lg:text-[8.5rem]">
            Let&apos;s Work Together.
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:mt-16 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <Reveal offset={0} className="lg:order-1">
            <div>
              <p className="max-w-lg text-base font-semibold leading-6 text-zinc-300">
                Get expert guidance for buying, selling, or investing in Calgary
                real estate. Let&apos;s build a strategy around your goals.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex bg-[#aeb7ad] px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-white"
              >
                {siteConfig.consultationLabel}
              </Link>
              <div className="mt-9 border-y border-zinc-800 py-8 lg:mt-12">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block break-words text-3xl font-semibold sm:text-5xl"
                >
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-3 block text-lg font-semibold text-zinc-400"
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
            </div>
          </Reveal>

          <Reveal delay={0.08} offset={0} className="lg:order-2">
            <div className="flex min-h-56 flex-col items-center justify-center gap-7 bg-[#151819] sm:min-h-80 lg:min-h-[350px]">
              <LogoBars
                className="h-12 w-16 gap-1.5 sm:h-16 sm:w-20 sm:gap-2"
                barClassName="w-2"
              />
              <p className="hidden text-3xl font-semibold uppercase tracking-[0.04em] text-white sm:block sm:text-4xl">
                {siteConfig.name}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function LogoBars({
  className = "",
  barClassName = "",
}: {
  className?: string;
  barClassName?: string;
}) {
  return (
    <span className={`flex items-end ${className}`} aria-hidden="true">
      {[28, 44, 60, 44, 28].map((height, index) => (
        <span
          key={`${height}-${index}`}
          className={`bg-[#aeb7ad] ${barClassName}`}
          style={{ height }}
        />
      ))}
    </span>
  );
}
