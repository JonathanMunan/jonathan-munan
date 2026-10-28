import Link from "next/link";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div>
      <section className="pb-24 pt-16 sm:pt-24 lg:pb-32">
        <Container>
          <p className="eyebrow">404</p>
          <h1 className="mt-5 max-w-2xl text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
            That page has moved or never existed
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
            No listing here. Head back to the homepage, browse the latest
            market reads, or just get in touch and tell me what you were
            looking for.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="btn-primary"
            >
              Back to homepage
            </Link>
            <Link
              href="/blog"
              className="btn-secondary"
            >
              Market insights
            </Link>
            <Link
              href="/contact"
              className="btn-secondary"
            >
              {siteConfig.consultationLabel}
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
