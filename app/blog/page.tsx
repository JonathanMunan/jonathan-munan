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
    <div>
      <ScrollTopOnMount />
      <section className="pb-20 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <HeroReveal>
            <p className="eyebrow">
              The Signal
            </p>
            <h1 className="mt-5 max-w-3xl text-[38px] font-medium leading-[1.06] tracking-[-0.02em] sm:text-[52px]">
              Market Insights
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-soft sm:text-lg">
              Plain-language reads of the Calgary market: what the numbers
              say, and what they mean for your next move.
            </p>
          </HeroReveal>

          <div className="mt-14 border-t border-ink">
            {posts.map((post, index) => (
              <Reveal key={post.meta.slug} delay={index * 0.05}>
                <Link
                  href={`/blog/${post.meta.slug}`}
                  className="group grid gap-3 border-b border-rule py-8 lg:grid-cols-[220px_1fr] lg:gap-10"
                >
                  <p className="font-mono text-[13px] leading-6 text-ink-soft">
                    {formatPostDate(post.meta.date)}
                    <span className="block text-ash-ink">
                      {post.meta.tag}
                    </span>
                  </p>
                  <div>
                    <h2 className="text-xl font-medium leading-snug group-hover:underline group-hover:underline-offset-4 sm:text-2xl">
                      {post.meta.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-ink-soft">
                      {post.meta.description}
                    </p>
                    <p className="mt-4 font-mono text-[13px] text-ash-ink">
                      {post.meta.readingMinutes} min read
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-20 max-w-lg lg:mt-28">
            <h2 className="text-xl font-medium">
              Calgary Market Updates
            </h2>
            <p className="mt-3 text-base leading-7 text-ink-soft">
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
