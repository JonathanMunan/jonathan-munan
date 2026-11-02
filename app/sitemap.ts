import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { posts } from "@/lib/blog";

// Bump this when static page content actually changes.
const staticPagesUpdated = new Date("2026-11-02T12:00:00-06:00");

export default function sitemap(): MetadataRoute.Sitemap {
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.meta.slug}`,
    lastModified: new Date(`${post.meta.date}T12:00:00-06:00`),
    changeFrequency: "monthly",
    priority: 0.5,
  }));

  return [
    {
      url: siteConfig.url,
      lastModified: staticPagesUpdated,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/buying`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/selling`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contact`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/privacy`,
      lastModified: new Date("2026-10-15T12:00:00-06:00"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/terms`,
      lastModified: new Date("2026-10-15T12:00:00-06:00"),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${siteConfig.url}/card`,
      lastModified: staticPagesUpdated,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: staticPagesUpdated,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/investors`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/landlords`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/home-value`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/buyers-guide`,
      lastModified: staticPagesUpdated,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    ...postEntries,
  ];
}
