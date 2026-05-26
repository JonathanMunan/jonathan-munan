"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type ConsultationLinkProps = {
  className?: string;
  children: ReactNode;
};

export function ConsultationLink({
  className,
  children,
}: ConsultationLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      href="/contact"
      className={className}
      onClick={(event) => {
        if (pathname !== "/contact") {
          return;
        }

        event.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }}
    >
      {children}
    </Link>
  );
}
