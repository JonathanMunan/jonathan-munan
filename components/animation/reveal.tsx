import type { ReactNode } from "react";

// Scroll-triggered fade-ins were retired in the Ledger redesign: they left
// whole sections blank until scrolled to, and slowed the page. These wrappers
// keep the old API so existing pages render their content immediately.

type WrapperProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  offset?: number;
  startScale?: number;
};

function Plain({ children, className = "" }: WrapperProps) {
  return <div className={className}>{children}</div>;
}

export const Reveal = Plain;
export const GrowReveal = Plain;
export const SlideInLeftReveal = Plain;
export const Stagger = Plain;
export const StaggerItem = Plain;

// Pure CSS entrance (see .hero-reveal in globals.css) so above-the-fold
// content paints immediately instead of waiting for JavaScript to hydrate.
export function HeroReveal({ children, className = "", delay = 0 }: WrapperProps) {
  return (
    <div
      className={`hero-reveal ${className}`}
      style={delay ? { animationDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
