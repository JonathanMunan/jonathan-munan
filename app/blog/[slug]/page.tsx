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
    <div>
      <ScrollTopOnMount />
      <JsonLd data={blogPostingSchema(post.meta)} />
      <article className="pb-20 pt-12 sm:pt-16 lg:pb-24">
        <Container>
          <div className="mx-auto max-w-3xl">
            <HeroReveal>
              <p className="font-mono text-[13px] text-ink-soft">
                {formatPostDate(post.meta.date)}
                <span className="text-ash-ink"> · {post.meta.tag}</span>
                <span> · {post.meta.readingMinutes} min read</span>
              </p>
              <h1 className="mt-5 text-[34px] font-medium leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
                {post.meta.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-ink-soft">
                {post.meta.description}
              </p>
            </HeroReveal>

            {post.stats ? (
              <Reveal className="mt-12 grid grid-cols-2 border-t border-ink lg:grid-cols-4">
                {post.stats.map((stat) => (
                  <div key={stat.label} className="border-b border-rule py-5 pr-4">
                    <p className="font-mono text-2xl sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      {stat.label}
                    </p>
                    {stat.note ? (
                      <p className="mt-1 text-sm text-ink-soft">{stat.note}</p>
                    ) : null}
                  </div>
                ))}
              </Reveal>
            ) : null}

            <Reveal className="post-body mt-12">
              <post.Body />
            </Reveal>

            <Reveal className="mt-16 border-t border-ink pt-10">
              <h2 className="text-xl font-medium">
                Get the next one in your inbox
              </h2>
              <div className="max-w-lg">
                <NewsletterForm />
              </div>
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-medium">
                <Link href="/blog" className="underline underline-offset-4">
                  All insights
                </Link>
                <Link
                  href="/contact"
                  className="underline underline-offset-4"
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
