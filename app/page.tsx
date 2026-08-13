import Image from "next/image";
import Link from "next/link";
import {
  GrowReveal,
  HeroReveal,
  Reveal,
  SlideInLeftReveal,
  Stagger,
  StaggerItem,
} from "@/components/animation/reveal";
import { ContactCtaVideo } from "@/components/contact-cta-video";
import { ConsultationLink } from "@/components/consultation-link";
import { FaqList } from "@/components/faq-list";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { ReviewsCarousel, type Review } from "@/components/reviews-carousel";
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
  partnerOne:
    "https://framerusercontent.com/images/7NhP9kVqYrgGw8wb9mBKZvTfvs.png?width=128&height=128",
  partnerTwo:
    "https://framerusercontent.com/images/5VVYL6VHiyN4hMAsVwSFFxx9Y.png?width=200&height=200",
  partnerThree:
    "https://framerusercontent.com/images/PBQNdP8AWp9l82ckJ4lcWR30GCc.png?width=128&height=128",
  partnerFour:
    "https://framerusercontent.com/images/DnpLieXFuzhgypZFSAxKZ6wIa0U.png?width=126&height=126",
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

const reviews: Review[] = [
  {
    quote:
      "Jonathan is super knowledgeable, thorough, and hardworking, but also genuinely kind and easy to work with. He made the whole process smooth and enjoyable. If you want a professional who also makes it a great experience, he is your guy.",
    name: "Renee Lemieux",
    role: "Investor",
    image: images.reviewer,
  },
  {
    quote:
      "Jonathan Munin was outstanding to work with. He's knowledgeable, strategic, and communicates clearly throughout the entire process. I always felt informed and confident in the decisions we made. His professionalism and strong negotiation skills truly set him apart. Highly recommend",
    name: "Allan Sinclair",
    role: "Investor",
    initial: "A",
  },
];

const partnerAvatars = [
  images.partnerOne,
  images.partnerTwo,
  images.partnerThree,
  images.partnerFour,
];

export default function Home() {
  return (
    <div className="bg-black text-white">
      <Hero />
      <NewsletterCtaSection />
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
    <section className="relative overflow-hidden pb-24 pt-28 sm:pb-32 sm:pt-32 xl:min-h-[860px] xl:pt-36">
      <Container className="relative z-10 grid gap-14 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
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
            <div className="mt-10 grid w-full max-w-[505px] grid-cols-[minmax(112px,0.45fr)_minmax(0,1fr)] gap-3 text-black sm:grid-cols-[170px_minmax(0,1fr)]">
              <div className="relative h-[136px] sm:h-[176px]">
                <Image
                  src={images.headshot}
                  alt="Jonathan Munan"
                  fill
                  priority
                  sizes="(max-width: 640px) 40vw, 170px"
                  className="object-cover"
                />
              </div>
              <div className="flex h-[136px] min-w-0 flex-col justify-between bg-white px-4 py-4 sm:h-[176px] sm:px-7 sm:py-6">
                <div>
                  <h2 className="text-lg font-semibold leading-tight sm:text-2xl">
                    Jonathan Munan
                  </h2>
                  <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
                    Real Estate Advisor
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-3 w-fit bg-black px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-zinc-800 sm:mt-5 sm:px-4 sm:py-2 sm:text-xs"
                >
                  Get in Touch
                </Link>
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
          className="hidden h-[620px] max-w-[760px] items-center justify-end gap-5 justify-self-end pl-8 pr-2 xl:flex xl:gap-6 xl:pr-0"
        >
          {[280, 380, 480, 580, 680, 780].map((height) => (
            <div
              key={height}
              className="w-20 bg-gradient-to-b from-transparent via-[#aeb7ad] to-transparent opacity-80 xl:w-24"
              style={{ height }}
            />
          ))}
        </HeroReveal>
      </Container>
    </section>
  );
}

function NewsletterCtaSection() {
  return (
    <section className="border-y border-zinc-800 bg-[#101213] py-10 sm:py-12">
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <p className="text-sm font-semibold text-zinc-500">
              Calgary Market Updates
            </p>
            <h2 className="mt-2 text-2xl font-semibold uppercase sm:text-3xl">
              Know the market before you move
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400">
              Get Calgary market insights and opportunities delivered to your
              inbox. No spam, unsubscribe anytime.
            </p>
          </div>
          <div className="w-full lg:max-w-md lg:shrink-0">
            <NewsletterForm className="mt-0" />
          </div>
        </Reveal>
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

        <div className="mt-14 grid gap-4">
          {services.map((service, index) => (
            <ServiceFeature
              key={service.title}
              service={service}
              reverse={index === 1}
              delay={index * 0.08}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServiceFeature({
  service,
  reverse = false,
  delay = 0,
}: {
  service: (typeof services)[number];
  reverse?: boolean;
  delay?: number;
}) {
  return (
    <article
      className={`grid gap-4 ${
        reverse ? "lg:grid-cols-[1fr_0.54fr]" : "lg:grid-cols-[0.54fr_1fr]"
      }`}
    >
      <GrowReveal
        delay={delay}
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
      </GrowReveal>
      <SlideInLeftReveal
        delay={delay + 0.08}
        className="flex min-h-64 flex-col justify-center bg-[#121212] px-9 py-8 sm:min-h-[300px] sm:px-12 lg:min-h-[280px] lg:px-16 lg:py-10 xl:min-h-[310px]"
      >
        <h3 className="text-2xl font-semibold sm:text-3xl">{service.title}</h3>
        <p className="mt-6 max-w-5xl text-sm leading-6 text-[#828282] xl:leading-6">
          {service.body}
        </p>
        <Link
          href={service.href}
          scroll={false}
          className="mt-7 w-fit bg-[#aeb7ad] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white"
        >
          Get More Info
        </Link>
      </SlideInLeftReveal>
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
          <StaggerItem className="lg:col-span-2" offset={0}>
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
          <StaggerItem className="lg:col-span-2" offset={0}>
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
          <StaggerItem className="lg:col-span-2" offset={0}>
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
    <GrowReveal className="h-full">
      <div className="relative h-full min-h-40 overflow-hidden bg-zinc-900 lg:min-h-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>
    </GrowReveal>
  );
}

function FillerBlock() {
  return <div className="h-full bg-zinc-900" aria-hidden="true" />;
}

function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 sm:py-20">
      <Container>
        <Reveal>
          <ReviewsCarousel reviews={reviews} partnerAvatars={partnerAvatars} />
        </Reveal>
      </Container>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="py-18 sm:py-24">
      <Container>
        <Reveal className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-semibold uppercase leading-tight sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="mx-auto mt-8 max-w-xs text-base leading-7 text-zinc-400 lg:mx-0">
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
          <FaqList items={faqs} />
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
          <Reveal className="lg:order-1">
            <div>
              <p className="max-w-lg text-base font-semibold leading-6 text-zinc-300">
                Get expert guidance for buying, selling, or investing in Calgary
                real estate. Let&apos;s build a strategy around your goals.
              </p>
              <ConsultationLink className="mt-6 inline-flex bg-[#aeb7ad] px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-white">
                {siteConfig.consultationLabel}
              </ConsultationLink>
              <div className="mt-12 border-y border-zinc-800 py-8">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="block text-[1.4rem] leading-tight font-semibold [overflow-wrap:anywhere] sm:text-4xl"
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
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Calgary Market Updates
                </h3>
                <NewsletterForm />
              </div>
            </div>
          </Reveal>
          <Reveal className="order-first lg:order-2" delay={0.08}>
            <ContactCtaVideo
              name={siteConfig.name} 
              containerClassName="flex min-h-56 items-center justify-center overflow-hidden bg-[#151819] sm:min-h-80 lg:min-h-[350px]"
              videoClassName="h-full min-h-56 w-full object-cover sm:min-h-80 lg:min-h-[350px]"
              />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
