import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { HeroReveal, Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { formatPostDate, posts } from "@/lib/blog";

export const metadata: Metadata = pageMetadata({
  title: "Market Insights",
  description:
    "Data-driven Calgary real estate market updates and neighbourhood insights from Jonathan Munan.",
  path: "/blog",
});

export default function BlogIndexPage() {
  return (
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <section className="pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
        <Container>
          <HeroReveal>
            <p className="text-xs font-bold text-white sm:text-sm">
              The Signal
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-semibold uppercase leading-none sm:text-5xl lg:text-6xl">
              Market Insights
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              Plain-language reads of the Calgary market: what the numbers
              say, and what they mean for your next move.
            </p>
          </HeroReveal>

          <div className="mt-16 border-t border-zinc-800 lg:mt-20">
            {posts.map((post, index) => (
              <Reveal key={post.meta.slug} delay={index * 0.05}>
                <Link
                  href={`/blog/${post.meta.slug}`}
                  className="group grid gap-3 border-b border-zinc-800 py-8 transition-colors sm:py-10 lg:grid-cols-[220px_1fr] lg:gap-10"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
                    {formatPostDate(post.meta.date)}
                    <span className="mt-1 block text-[#aeb7ad]">
                      {post.meta.tag}
                    </span>
                  </p>
                  <div>
                    <h2 className="text-xl font-semibold uppercase leading-tight transition-colors group-hover:text-[#aeb7ad] sm:text-2xl">
                      {post.meta.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">
                      {post.meta.description}
                    </p>
                    <p className="mt-4 text-sm font-semibold text-zinc-400">
                      {post.meta.readingMinutes} min read
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 max-w-lg lg:mt-28">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
              Calgary Market Updates
            </h2>
            <p className="mt-3 text-base leading-7 text-zinc-400">
              Get each new market read in your inbox. No spam, just the
              signal.
            </p>
            <NewsletterForm />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
