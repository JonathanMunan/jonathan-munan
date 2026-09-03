import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HeroReveal, Reveal } from "@/components/animation/reveal";
import { Container } from "@/components/layout/container";
import { NewsletterForm } from "@/components/newsletter-form";
import { ScrollTopOnMount } from "@/components/scroll-top-on-mount";
import { siteConfig } from "@/config/site";
import { formatPostDate, getPost, postDateTime, posts } from "@/lib/blog";
import { JsonLd } from "@/components/json-ld";
import { blogPostingSchema } from "@/lib/structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.meta.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return {};
  }

  const url = `${siteConfig.url}/blog/${post.meta.slug}`;

  return {
    title: post.meta.title,
    description: post.meta.description,
    alternates: { canonical: `/blog/${post.meta.slug}` },
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description,
      url,
      publishedTime: postDateTime(post.meta.date),
      modifiedTime: postDateTime(post.meta.date),
      authors: [siteConfig.url],
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta.title,
      description: post.meta.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-black text-white">
      <ScrollTopOnMount />
      <JsonLd data={blogPostingSchema(post.meta)} />
      <article className="pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
        <Container>
          <div className="mx-auto max-w-3xl">
            <HeroReveal>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
                {formatPostDate(post.meta.date)}
                <span className="text-[#aeb7ad]"> · {post.meta.tag}</span>
                <span> · {post.meta.readingMinutes} min read</span>
              </p>
              <h1 className="mt-5 text-3xl font-semibold uppercase leading-none sm:text-5xl">
                {post.meta.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-zinc-400">
                {post.meta.description}
              </p>
            </HeroReveal>

            {post.stats ? (
              <Reveal className="mt-12 grid grid-cols-2 gap-px bg-zinc-800 lg:grid-cols-4">
                {post.stats.map((stat) => (
                  <div key={stat.label} className="bg-black py-6 pr-4">
                    <p className="text-2xl font-semibold sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-zinc-400">
                      {stat.label}
                    </p>
                    {stat.note ? (
                      <p className="mt-1 text-sm text-zinc-400">{stat.note}</p>
                    ) : null}
                  </div>
                ))}
              </Reveal>
            ) : null}

            <Reveal className="post-body mt-12">
              <post.Body />
            </Reveal>

            <Reveal className="mt-16 border-t border-zinc-800 pt-10">
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
                Get the next one in your inbox
              </h2>
              <div className="max-w-lg">
                <NewsletterForm />
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-semibold uppercase text-zinc-300">
                <Link href="/blog" className="transition-colors hover:text-white">
                  ← All insights
                </Link>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Work with Jonathan
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </article>
    </div>
  );
}
