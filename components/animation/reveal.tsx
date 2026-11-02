import type { ReactNode } from "react";

// Fade-ins were retired in the Ledger redesign: they left sections blank until
// scrolled to and slowed the page. These wrappers keep the old API so existing
// pages render their content immediately.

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

// The hero used to fade in; it now paints instantly so the headline counts
// as loaded the moment it arrives (better for ad landing pages and Google).
export const HeroReveal = Plain;
