import Link from "next/link";
import { NewsletterForm } from "@/components/newsletter-form";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="bg-zinc-950 py-14 text-white sm:py-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link
              href="/"
              className="text-xl font-semibold tracking-[0.08em] uppercase"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
              Calgary-focused real estate guidance for buying, selling, and
              planning your next move with confidence.
            </p>
            <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Calgary Market Updates
            </h2>
            <NewsletterForm />
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Navigation
            </h2>
            <nav className="mt-5 flex flex-col gap-3" aria-label="Footer">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-zinc-300 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-500">
              Contact
            </h2>
            <div className="mt-5 flex flex-col gap-3 text-sm text-zinc-300">
              <a
                className="[overflow-wrap:anywhere] hover:text-white"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
              <a
                className="[overflow-wrap:anywhere] hover:text-white"
                href={siteConfig.phoneHref}
              >
                {siteConfig.phone}
              </a>
              <div className="flex gap-4 pt-2">
                {siteConfig.socialLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400 hover:text-white"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </div>
      </Container>
    </footer>
  );
}
