"use client";

import { useSyncExternalStore } from "react";

type ContactCtaVideoProps = {
  name: string;
};

export function ContactCtaVideo({ name }: ContactCtaVideoProps) {
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!isMounted) {
    return (
      <div
        className="flex min-h-80 items-center justify-center overflow-hidden bg-zinc-900"
        aria-hidden="true"
      />
    );
  }

  return (
    <div className="flex min-h-80 items-center justify-center overflow-hidden bg-zinc-900">
      <video
        className="h-full min-h-80 w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        aria-label={name}
      >
        <source src="/logo-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
