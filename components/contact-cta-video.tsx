"use client";

import { useSyncExternalStore } from "react";

type ContactCtaVideoProps = {
  name: string;
  containerClassName?: string;
  videoClassName?: string;
};

export function ContactCtaVideo({
  name,
  containerClassName = "flex min-h-80 items-center justify-center overflow-hidden bg-zinc-900",
  videoClassName = "h-full min-h-80 w-full object-cover",
}: ContactCtaVideoProps) {
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!isMounted) {
    return (
      <div
        className={containerClassName}
        aria-hidden="true"
      />
    );
  }

  return (
    <div className={containerClassName}>
      <video
        className={videoClassName}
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
