import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent text-white">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-4 text-lg font-semibold tracking-[0.04em] uppercase mix-blend-difference"
          aria-label={`${siteConfig.name} home`}
        >
          <LogoMark />
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/85 mix-blend-difference transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden border border-white/70 bg-white px-5 py-3 text-sm font-semibold text-black shadow-sm transition-colors hover:bg-zinc-200 md:inline-flex"
        >
          Get in Touch
        </Link>

        <details className="group relative md:hidden">
          <summary
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center mix-blend-difference"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Menu</span>
            <span className="relative h-4 w-5">
              <span className="absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform group-open:translate-y-[7px] group-open:rotate-45" />
              <span className="absolute left-0 top-[7px] h-0.5 w-5 bg-white transition-opacity group-open:opacity-0" />
              <span className="absolute bottom-0 left-0 h-0.5 w-5 bg-white transition-transform group-open:-translate-y-[7px] group-open:-rotate-45" />
            </span>
          </summary>
          <div className="absolute right-0 mt-4 w-[calc(100vw-2.5rem)] max-w-sm border border-white/10 bg-black/90 p-4 shadow-xl backdrop-blur-md">
            <nav className="flex flex-col" aria-label="Mobile primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-white/10 px-2 py-4 text-base font-medium text-white last:border-b-0"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 bg-white px-5 py-3 text-center text-sm font-semibold text-black"
              >
                Get in Touch
              </Link>
            </nav>
          </div>
        </details>
      </Container>
    </header>
  );
}

function LogoMark() {
  return (
    <span className="flex h-8 w-10 items-end gap-1" aria-hidden="true">
      {[18, 28, 38, 28, 18].map((height, index) => (
        <span
          key={`${height}-${index}`}
          className="w-1.5 bg-[#aeb7ad]"
          style={{ height }}
        />
      ))}
    </span>
  );
}
