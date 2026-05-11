import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "./container";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-transparent text-white">
      <Container className="flex h-14 items-center justify-between lg:h-22">
        <Link
          href="/"
          className="relative z-20 flex items-center gap-3 text-base font-semibold tracking-[0.04em] uppercase mix-blend-difference lg:text-xl"
          aria-label={`${siteConfig.name} home`}
        >
          <LogoMark />
          <span className="hidden sm:inline">{siteConfig.name}</span>
        </Link>

        <div className="ml-auto hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-7" aria-label="Primary">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold uppercase text-white/90 mix-blend-difference transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="inline-flex border border-white/70 bg-white px-3 py-1.5 text-sm font-semibold text-black shadow-sm transition-colors hover:bg-zinc-200"
          >
            Get in Touch
          </Link>
        </div>

        <details className="group md:hidden">
          <summary
            className="relative z-20 flex h-11 w-11 cursor-pointer list-none items-center justify-center mix-blend-difference"
            aria-label="Toggle navigation menu"
          >
            <span className="sr-only">Menu</span>
            <span className="relative h-4 w-5">
              <span className="absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform group-open:translate-y-[7px] group-open:rotate-45" />
              <span className="absolute left-0 top-[7px] h-0.5 w-5 bg-white transition-opacity group-open:opacity-0" />
              <span className="absolute bottom-0 left-0 h-0.5 w-5 bg-white transition-transform group-open:-translate-y-[7px] group-open:-rotate-45" />
            </span>
          </summary>
          <div className="fixed inset-x-0 top-0 z-10 bg-black px-6 pb-6 pt-20 shadow-xl">
            <nav className="flex flex-col" aria-label="Mobile primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-1.5 text-lg font-bold uppercase leading-6 text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="mt-4 w-full bg-white px-5 py-2.5 text-center text-base font-semibold leading-5 text-black"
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
    <svg
      className="h-8 w-8 lg:h-9 lg:w-9"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="#a7b1a6"
        d="M7 34h7v24H7V34Zm13-13h7v37h-7V21Zm13-12h7v49h-7V9Zm13 12h7v37h-7V21Zm13 13h7v24h-7V34Z"
      />
    </svg>
  );
}
