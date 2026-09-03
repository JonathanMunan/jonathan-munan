"use client";

import { useSyncExternalStore } from "react";

type ContactCtaVideoProps = {
  containerClassName?: string;
  videoClassName?: string;
};

export function ContactCtaVideo({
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
    <div className={containerClassName} aria-hidden="true">
      <video
        className={videoClassName}
        autoPlay
        loop
        muted
        playsInline
        tabIndex={-1}
      >
        <source src="/logo-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
