import type { ComponentPropsWithoutRef, ReactNode } from "react";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
  tone?: "light" | "dark" | "muted";
};

const tones = {
  light: "bg-white text-zinc-950",
  muted: "bg-stone-100 text-zinc-950",
  dark: "bg-zinc-950 text-white",
};

export function Section({
  children,
  className = "",
  tone = "light",
  ...props
}: SectionProps) {
  return (
    <section className={`py-20 sm:py-24 ${tones[tone]} ${className}`} {...props}>
      {children}
    </section>
  );
}
