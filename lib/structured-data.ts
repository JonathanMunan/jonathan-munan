import { siteConfig } from "@/config/site";
import type { Faq } from "@/lib/faqs";
import type { PostMeta } from "@/lib/blog";

export function realEstateAgentSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteConfig.url}/#agent`,
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/headshot.jpg`,
    telephone: siteConfig.phoneE164,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: { "@type": "City", name: "Calgary" },
    parentOrganization: { "@type": "Organization", name: "CIR Realty" },
    sameAs: siteConfig.socialLinks.map((link) => link.href),
  };
}

export function faqSchema(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function blogPostingSchema(meta: PostMeta) {
  const url = `${siteConfig.url}/blog/${meta.slug}`;
  const published = `${meta.date}T12:00:00-06:00`;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description: meta.description,
    datePublished: published,
    dateModified: published,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}
