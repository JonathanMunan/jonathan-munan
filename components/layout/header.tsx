"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { Container } from "./container";
import { Logo } from "./logo";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white text-ink">
      <div className="bg-ink text-[13px] text-silver">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2">
          <span>Jonathan Munan · Real estate agent · CIR Realty</span>
          <a
            href={siteConfig.phoneHref}
            className="font-mono text-white hover:text-silver"
          >
            {siteConfig.phone}
          </a>
        </Container>
      </div>

      <div className="border-b border-ink">
        <Container className="flex h-16 items-center justify-between gap-6 lg:h-[72px]">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            onClick={() => setIsMenuOpen(false)}
          >
            <Logo />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            <nav className="flex items-center gap-7 text-sm" aria-label="Primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={`underline-offset-[6px] hover:underline ${
                    pathname === item.href ? "underline decoration-ash decoration-2" : ""
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href="/investors" className="btn-primary min-h-10 px-4 text-sm">
              Get deal numbers
            </Link>
          </div>

          <button
            type="button"
            className="flex h-11 w-11 cursor-pointer items-center justify-center lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-ink transition-transform ${
                  isMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-ink transition-opacity ${
                  isMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 bg-ink transition-transform ${
                  isMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </Container>
      </div>

      {isMenuOpen ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-b border-ink bg-white shadow-lg lg:hidden"
        >
          <Container className="py-4">
            <nav className="flex flex-col" aria-label="Mobile primary">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-b border-rule py-3.5 text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/investors"
                onClick={() => setIsMenuOpen(false)}
                className="btn-primary mt-5"
              >
                Get deal numbers
              </Link>
              <Link
                href="/home-value"
                onClick={() => setIsMenuOpen(false)}
                className="btn-secondary mt-3"
              >
                Free home value
              </Link>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
