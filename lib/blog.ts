import type { ComponentType } from "react";
import * as bridgeland from "@/content/blog/living-in-bridgeland-calgary";
import * as howToRead from "@/content/blog/how-to-read-a-calgary-market-report";
import * as inglewood from "@/content/blog/living-in-inglewood-calgary";
import * as inglewoodPrices from "@/content/blog/inglewood-calgary-home-prices-2026";
import * as july2026 from "@/content/blog/july-2026-calgary-market-signal";
import * as october2026 from "@/content/blog/october-2026-calgary-market-signal";
import * as ramsay from "@/content/blog/living-in-ramsay-calgary";
import * as september2026 from "@/content/blog/september-2026-calgary-market-signal";

export type PostStat = {
  value: string;
  label: string;
  note?: string;
};

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tag: string;
  readingMinutes: number;
};

export type Post = {
  meta: PostMeta;
  stats?: PostStat[];
  Body: ComponentType;
};

// To add a post: create a file in content/blog/ exporting meta, Body, and
// optionally stats, then add it to this list. Sorted newest first below.
const registeredPosts: Post[] = [
  { meta: october2026.meta, stats: october2026.stats, Body: october2026.Body },
  { meta: ramsay.meta, stats: ramsay.stats, Body: ramsay.Body },
  { meta: inglewoodPrices.meta, stats: inglewoodPrices.stats, Body: inglewoodPrices.Body },
  { meta: september2026.meta, stats: september2026.stats, Body: september2026.Body },
  { meta: bridgeland.meta, stats: bridgeland.stats, Body: bridgeland.Body },
  { meta: inglewood.meta, stats: inglewood.stats, Body: inglewood.Body },
  { meta: july2026.meta, stats: july2026.stats, Body: july2026.Body },
  { meta: howToRead.meta, Body: howToRead.Body },
];

export const posts: Post[] = [...registeredPosts].sort((a, b) =>
  b.meta.date.localeCompare(a.meta.date),
);

export function postDateTime(date: string): string {
  return `${date}T12:00:00-06:00`;
}

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.meta.slug === slug);
}

export function formatPostDate(date: string): string {
  return new Date(`${date}T12:00:00-06:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "America/Edmonton",
  });
}
