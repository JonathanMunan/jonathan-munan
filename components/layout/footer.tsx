import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="border-t border-zinc-900 bg-black pb-28 pt-14 text-white sm:pb-16 sm:pt-16">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <Link
              href="/"
              className="text-xl font-semibold tracking-[0.08em] uppercase"
            >
              {siteConfig.name}
            </Link>
            <p className="mt-2 text-sm text-zinc-400">
              Realtor, CIR Realty
            </p>
            <p className="mt-5 max-w-md text-sm leading-6 text-zinc-400">
              Calgary real estate guidance for buying, selling, and investing,
              with the numbers shown and the trade-offs explained.
            </p>
            <a
              href={siteConfig.address.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-5 block text-sm leading-6 text-zinc-400 transition-colors hover:text-white"
            >
              {siteConfig.address.display}
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
              Explore
            </h2>
            <nav className="mt-5 flex flex-col gap-3" aria-label="Footer">
              {siteConfig.footerLinks.map((item) => (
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
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-zinc-400">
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

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs leading-5 text-zinc-400 sm:flex-row sm:justify-between">
          <p>Jonathan Munan · Realtor · CIR Realty · Calgary, Alberta</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; SMS Policy
            </Link>
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
