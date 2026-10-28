import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="bg-ink text-sm text-silver">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.8fr_0.9fr]">
          <div>
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <Logo tone="light" />
            </Link>
            <p className="mt-5 text-white">Realtor, CIR Realty</p>
            <p className="mt-1">
              Licensed in residential, commercial and property management.
            </p>
            <a
              href={siteConfig.address.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block hover:text-white"
            >
              {siteConfig.address.display}
            </a>
          </div>

          <div>
            <h2 className="font-mono text-xs text-ash">Explore</h2>
            <nav className="mt-4 flex flex-col gap-2.5" aria-label="Footer">
              {siteConfig.footerLinks.map((item) => (
                <Link key={item.href} href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="min-w-0">
            <h2 className="font-mono text-xs text-ash">Contact</h2>
            <div className="mt-4 flex flex-col gap-2.5 font-mono">
              <a className="text-white hover:text-silver" href={siteConfig.phoneHref}>
                {siteConfig.phone}
              </a>
              <a
                className="text-white [overflow-wrap:anywhere] hover:text-silver"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
            </div>
            <div className="mt-5 flex gap-5">
              {siteConfig.socialLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-white underline underline-offset-4 hover:text-silver"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-[#3c4244] pt-6 text-xs sm:flex-row sm:justify-between">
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
