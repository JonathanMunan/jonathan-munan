import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <Container className="flex h-20 items-center justify-between">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.08em] text-zinc-950 uppercase"
          aria-label={`${siteConfig.name} home`}
        >
          {siteConfig.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full bg-[#a0a79d] px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-[#b3baaf] md:inline-flex"
        >
          {siteConfig.consultationLabel}
        </Link>

        <details className="group relative md:hidden">
          <summary
            className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-black/10"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Menu</span>
            <span className="relative h-4 w-5">
              <span className="absolute left-0 top-0 h-0.5 w-5 bg-zinc-950 transition-transform group-open:translate-y-[7px] group-open:rotate-45" />
              <span className="absolute left-0 top-[7px] h-0.5 w-5 bg-zinc-950 transition-opacity group-open:opacity-0" />
              <span className="absolute bottom-0 left-0 h-0.5 w-5 bg-zinc-950 transition-transform group-open:-translate-y-[7px] group-open:-rotate-45" />
            </span>
          </summary>
          <div className="absolute right-0 mt-4 w-[calc(100vw-2.5rem)] max-w-sm border border-black/10 bg-white p-4 shadow-xl">
            <nav className="flex flex-col" aria-label="Mobile primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border-b border-black/10 px-2 py-4 text-base font-medium text-zinc-950 last:border-b-0"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 rounded-full bg-[#a0a79d] px-5 py-3 text-center text-sm font-semibold text-zinc-950"
              >
                {siteConfig.consultationLabel}
              </Link>
            </nav>
          </div>
        </details>
      </Container>
    </header>
  );
}
