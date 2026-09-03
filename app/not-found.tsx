import Link from "next/link";
import { Container } from "@/components/layout/container";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <div className="bg-black text-white">
      <section className="pb-32 pt-36 sm:pt-40 lg:pb-40 lg:pt-48">
        <Container>
          <p className="text-xs font-bold text-white sm:text-sm">404</p>
          <h1 className="mt-4 max-w-2xl text-3xl font-semibold uppercase leading-none sm:text-5xl lg:text-6xl">
            That page has moved or never existed
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
            No listing here. Head back to the homepage, browse the latest
            market reads, or just get in touch and tell me what you were
            looking for.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex bg-[#aeb7ad] px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-white"
            >
              Back to homepage
            </Link>
            <Link
              href="/blog"
              className="inline-flex border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white"
            >
              Market insights
            </Link>
            <Link
              href="/contact"
              className="inline-flex border border-zinc-700 px-5 py-3 text-sm font-medium text-white transition-colors hover:border-white"
            >
              {siteConfig.consultationLabel}
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
