type LogoProps = {
  className?: string;
  tone?: "dark" | "light";
};

// The signal-bar mark from the JM Visual Direction, drawn inline so it stays
// crisp at any size and needs no image request.
export function LogoMark({ className = "h-[22px] w-[30px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 50 36" aria-hidden="true" className={`fill-ash ${className}`}>
      <rect x="0" y="16" width="6" height="20" />
      <rect x="11" y="6" width="6" height="22" />
      <rect x="22" y="0" width="6" height="34" />
      <rect x="33" y="6" width="6" height="22" />
      <rect x="44" y="16" width="6" height="20" />
    </svg>
  );
}

export function Logo({ className = "", tone = "dark" }: LogoProps) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark />
      <span
        className={`text-[15px] font-semibold tracking-[0.14em] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        JONATHAN MUNAN
      </span>
    </span>
  );
}
