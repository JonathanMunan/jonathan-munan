import Image from "next/image";
import Link from "next/link";
import {
  HeroReveal,
  Reveal,
  Stagger,
  StaggerItem,
} from "@/components/animation/reveal";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

const images = {
  headshot:
    "https://framerusercontent.com/images/GJSvwzN5KOsUHu1OsN0qTc0PO8.jpg?width=408&height=477",
  cirLogo:
    "https://framerusercontent.com/images/4S8VLnETE135s6AIWlkhpjm0ZXo.png?width=2150&height=381",
  patio:
    "https://framerusercontent.com/images/3FnQX6JFtw9IKzRRpPfbWnJukl0.jpg?width=1920&height=1280",
  openHome:
    "https://framerusercontent.com/images/5olMc3H2V37uqdVeMXDBqMopSQc.jpg?width=640&height=640",
  lounge:
    "https://framerusercontent.com/images/GyPeounzipWeaVaiKgBF1XQp0to.jpg?width=640&height=427",
  kitchen:
    "https://framerusercontent.com/images/ENMRMndXxL131bHITdGYlNMjfw.jpg?width=640&height=699",
  bath:
    "https://framerusercontent.com/images/GSlXu2RNtFqthjksDjrfpAkUnoA.jpg?width=640&height=640",
  reviewer:
    "https://framerusercontent.com/images/EEghIZIuI8srOI3i9ieMdcvcUs.jpg?width=100&height=100",
};

const services = [
  {
    title: "Buying",
    href: "/buying",
    image: images.patio,
    alt: "Modern Calgary home patio",
    body: "Buying a home is one of the most important financial decisions you will make. I guide clients through every step of the process, from understanding the market to negotiating the final purchase. My approach starts with identifying the right properties based on your goals, budget, and lifestyle. I provide access to new listings the moment they hit the market, arrange private showings, and help evaluate each property with clear and precise insights. When the right opportunity appears, I handle the strategy: structuring a strong offer, negotiating price and conditions, coordinating inspections, and ensuring the transaction closes smoothly. My focus is helping you secure the right property at the best possible terms.",
  },
  {
    title: "Selling",
    href: "/selling",
    image: images.openHome,
    alt: "Contemporary home opening to a patio",
    body: "Selling a property requires more than simply listing it online. A successful sale depends on strategic pricing, strong marketing, and effective negotiation. I position each listing to attract the most qualified buyers through professional photography, a virtual tour, targeted digital marketing, exposure on major real estate platforms, and coordinated showings and open houses. Market data and buyer activity are closely monitored to ensure the property remains competitive. From listing preparation to final negotiations, I manage the entire process with a clear objective: maximize the sale price while minimizing stress for you.",
  },
  {
    title: "Investment Properties",
    href: "/contact",
    image: images.lounge,
    alt: "Warm modern living room",
    body: "Real estate can be one of the most powerful tools for long-term wealth building when approached strategically. I work with investors to identify opportunities that align with their financial goals, risk tolerance, and time horizon. This includes analyzing rental income potential, cap rates, appreciation trends, and redevelopment opportunities. Whether the goal is acquiring rental properties, value-add renovations, or assembling a portfolio of income-producing assets, I provide the data and guidance needed to make confident decisions. My focus is helping investors find properties that perform: assets that generate cash flow today while building equity for the future.",
  },
];

const values = [
  {
    title: "Market Insight",
    body: "Deep analysis of Calgary's market helps guide every decision with clarity and confidence.",
  },
  {
    title: "Smart Strategy",
    body: "Every transaction follows a clear strategy designed to protect your interests.",
  },
  {
    title: "Strong Negotiation",
    body: "Focused negotiation ensures you secure the strongest possible outcome.",
  },
  {
    title: "Client Focus",
    body: "Every client receives personal attention and guidance throughout the process.",
  },
  {
    title: "Clear Guidance",
    body: "Transparent communication so you always understand every step.",
  },
  {
    title: "Long-Term Value",
    body: "Decisions are made with long-term property value and growth in mind.",
  },
];

const faqs = [
  "Do I need mortgage pre-approval before starting a home search?",
  "How do you determine the right listing price for a property?",
  "What marketing is included when selling with you?",
  "Do you work with real estate investors?",
  "What is it like to work with you during the process?",
];

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Hero />
      <ServicesSection />
      <AboutSection />
      <ReviewsSection />
      <FaqSection />
      <ContactCta />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-32 lg:min-h-[860px] lg:pt-36">
      <Container className="relative z-10 grid gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div className="max-w-[720px]">
          <HeroReveal>
            <p className="text-sm font-bold text-white">
              Buy smarter. Sell stronger.
            </p>
            <h1 className="mt-6 max-w-[760px] text-4xl font-semibold uppercase leading-[0.96] sm:text-6xl xl:text-7xl">
              Data-Driven Real Estate Advice
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <p className="mt-7 max-w-xl text-base leading-7 text-zinc-200 sm:text-lg">
              Precise negotiation, deep market insight, and a clear strategy for
              buyers, sellers, and investors.
            </p>
          </HeroReveal>

          <HeroReveal delay={0.22}>
            <div className="mt-10 w-full max-w-lg border border-zinc-800 bg-white p-1 text-black">
              <div className="grid grid-cols-[0.8fr_1fr]">
                <div className="relative min-h-36 sm:min-h-48">
                  <Image
                    src={images.headshot}
                    alt="Jonathan Munan"
                    fill
                    priority
                    sizes="(max-width: 640px) 40vw, 210px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h2 className="text-xl font-semibold sm:text-2xl">
                      Jonathan Munan
                    </h2>
                    <p className="mt-1 text-sm text-zinc-600">
                      Real Estate Advisor
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="mt-6 w-fit bg-black px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>
            </div>
          </HeroReveal>

          <HeroReveal delay={0.3}>
            <div className="relative mt-10 h-10 w-48">
              <Image
                src={images.cirLogo}
                alt="CIR Realty"
                fill
                sizes="190px"
                className="object-contain object-left"
              />
            </div>
          </HeroReveal>
        </div>

        <HeroReveal
          delay={0.18}
          className="hidden h-[620px] items-center justify-end gap-8 lg:flex"
        >
          {[260, 360, 460, 560, 660].map((height) => (
            <div
              key={height}
              className="w-28 bg-gradient-to-b from-transparent via-[#aeb7ad] to-transparent opacity-80 xl:w-32"
              style={{ height }}
            />
          ))}
        </HeroReveal>
      </Container>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-18 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-zinc-500">Strategic Support</p>
          <h2 className="mt-3 text-3xl font-semibold uppercase sm:text-5xl">
            Real Estate Services
          </h2>
        </Reveal>

        <Stagger className="mt-14 grid gap-4">
          {services.map((service, index) => (
            <StaggerItem key={service.title}>
              <ServiceFeature service={service} reverse={index === 1} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

function ServiceFeature({
  service,
  reverse = false,
}: {
  service: (typeof services)[number];
  reverse?: boolean;
}) {
  return (
    <article
      className={`grid gap-4 ${
        reverse ? "lg:grid-cols-[1fr_0.54fr]" : "lg:grid-cols-[0.54fr_1fr]"
      }`}
    >
      <div
        className={`relative min-h-64 overflow-hidden sm:min-h-[300px] lg:min-h-[280px] xl:min-h-[310px] ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <Image
          src={service.image}
          alt={service.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 640px"
          className="object-cover"
        />
      </div>
      <div className="flex min-h-64 flex-col justify-center bg-[#121212] px-9 py-8 sm:min-h-[300px] sm:px-12 lg:min-h-[280px] lg:px-16 lg:py-10 xl:min-h-[310px]">
        <h3 className="text-2xl font-semibold sm:text-3xl">{service.title}</h3>
        <p className="mt-6 max-w-5xl text-xs leading-5 text-[#828282] xl:text-sm xl:leading-6">
          {service.body}
        </p>
        <Link
          href={service.href}
          className="mt-7 w-fit bg-[#aeb7ad] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white"
        >
          Get More Info
        </Link>
      </div>
    </article>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <Container>
        <Reveal className="max-w-lg">
          <p className="text-sm font-semibold">About Me</p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">
            Real Estate Strategy With Purpose
          </h2>
        </Reveal>

        <Stagger className="mt-12 grid gap-3 lg:grid-cols-10 lg:auto-rows-[150px] xl:auto-rows-[170px]">
          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[0]} />
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>
          <StaggerItem className="lg:col-span-2">
            <ImageTile src={images.kitchen} alt="Modern kitchen" />
          </StaggerItem>
          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[1]} />
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>

          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>
          <StaggerItem className="lg:col-span-2">
            <ImageTile src={images.bath} alt="Luxury bathroom" />
          </StaggerItem>
          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[2]} />
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>
          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[3]} />
          </StaggerItem>

          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[4]} />
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>
          <StaggerItem className="lg:col-span-3">
            <ValueCard {...values[5]} />
          </StaggerItem>
          <StaggerItem className="lg:col-span-2">
            <ImageTile src={images.patio} alt="Modern home patio" />
          </StaggerItem>
          <StaggerItem className="hidden lg:block">
            <FillerBlock />
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}

function ValueCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="flex h-full min-h-40 flex-col justify-between border border-zinc-800 bg-black p-7 lg:min-h-0 lg:p-7">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-12 max-w-md text-sm leading-6 text-zinc-400 lg:mt-0">
        {body}
      </p>
    </article>
  );
}

function ImageTile({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-full min-h-40 overflow-hidden bg-zinc-900 lg:min-h-0">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-cover"
      />
    </div>
  );
}

function FillerBlock() {
  return <div className="h-full bg-zinc-900" aria-hidden="true" />;
}

function ReviewsSection() {
  return (
    <section id="reviews" className="py-18 sm:py-24">
      <Container>
        <Stagger className="grid gap-6 lg:grid-cols-[0.47fr_1fr]">
          <StaggerItem className="bg-zinc-900 p-8 sm:p-10 lg:min-h-[320px]">
            <h2 className="text-3xl font-semibold sm:text-4xl">
              What Clients Say
            </h2>
            <p className="mt-5 max-w-md text-base leading-7 text-zinc-300">
              We have had the privilege of partnering with ambitious clients
              across Calgary. Here is how we helped them succeed.
            </p>
            <div className="mt-20 flex flex-wrap items-center gap-5">
              <div className="flex -space-x-3">
                {[images.reviewer, images.headshot, images.reviewer].map(
                  (src, index) => (
                    <div
                      key={`${src}-${index}`}
                      className="relative h-12 w-12 overflow-hidden border-2 border-zinc-900 bg-white"
                    >
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                  ),
                )}
                <div className="flex h-12 w-14 items-center justify-center bg-white text-sm font-semibold text-black">
                  30+
                </div>
              </div>
              <div>
                <p className="text-xl tracking-[0.12em]">*****</p>
                <p className="text-sm font-semibold">Trusted by our partners</p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem>
            <figure className="flex h-full min-h-[320px] flex-col justify-between bg-[#aeb7ad] p-8 text-black sm:p-10 lg:p-12">
              <blockquote className="max-w-6xl text-3xl font-medium leading-tight sm:text-4xl xl:text-5xl">
                Jonathan is super knowledgeable, thorough, and hardworking, but
                also genuinely kind and easy to work with. He made the whole
                process smooth and enjoyable. If you want a professional who
                also makes it a great experience, he is your guy.
              </blockquote>
              <figcaption className="mt-14 flex items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden">
                    <Image
                      src={images.reviewer}
                      alt="Renee Lemieux"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xl font-semibold">Renee Lemieux</p>
                    <p className="text-sm text-black/60">Investor</p>
                  </div>
                </div>
                <div className="hidden gap-2 sm:flex">
                  <button
                    className="h-10 w-10 bg-white text-xl"
                    aria-label="Previous review"
                  >
                    &larr;
                  </button>
                  <button
                    className="h-10 w-10 bg-white text-xl"
                    aria-label="Next review"
                  >
                    &rarr;
                  </button>
                </div>
              </figcaption>
            </figure>
          </StaggerItem>
        </Stagger>
      </Container>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="py-18 sm:py-24">
      <Container>
        <Reveal className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <h2 className="text-4xl font-semibold uppercase leading-tight sm:text-6xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-8 max-w-xs text-base leading-7 text-zinc-400">
              Clear answers about buying, selling, and investing in Calgary real
              estate.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex bg-[#aeb7ad] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white"
            >
              Get in Touch
            </Link>
          </div>
          <div className="divide-y divide-zinc-800 border-y border-zinc-800">
            {faqs.map((question) => (
              <details key={question} className="group py-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold sm:text-xl">
                  {question}
                  <span className="text-3xl font-light transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-5 max-w-3xl text-base leading-7 text-zinc-400">
                  We will review your goals, timeline, financing, and property
                  fit, then build a practical next step based on current Calgary
                  market data.
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function ContactCta() {
  return (
    <section className="pb-20 pt-10 sm:pb-24">
      <Container>
        <Reveal>
          <h2 className="text-5xl font-semibold leading-none sm:text-7xl lg:text-[8.5rem]">
            Let&apos;s Work Together.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <Reveal>
            <div>
              <p className="max-w-lg text-base font-semibold leading-6 text-zinc-300">
                Get expert guidance for buying, selling, or investing in Calgary
                real estate. Let&apos;s build a strategy around your goals.
              </p>
              <Link
                href="/contact"
                className="mt-6 inline-flex bg-[#aeb7ad] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white"
              >
                {siteConfig.consultationLabel}
              </Link>
              <div className="mt-12 border-y border-zinc-800 py-8">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-3xl font-semibold sm:text-5xl"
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
          <Reveal delay={0.08}>
            <div className="flex min-h-80 flex-col items-center justify-center gap-7 bg-zinc-900">
              <LogoBars className="h-16 w-20 gap-2" barClassName="w-2" />
              <p className="text-3xl font-semibold uppercase tracking-[0.04em] text-white sm:text-4xl">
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
