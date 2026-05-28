"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";

export type Review = {
  quote: string;
  name: string;
  role: string;
  image?: string;
  initial?: string;
};

type ReviewsCarouselProps = {
  reviews: Review[];
  partnerAvatars: string[];
};

const transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1],
} as const;

export function ReviewsCarousel({
  reviews,
  partnerAvatars,
}: ReviewsCarouselProps) {
  const reduceMotion = useReducedMotion();
  const [[activeIndex, direction], setActive] = useState([0, 1]);
  const activeReview = reviews[activeIndex];

  const goTo = (nextIndex: number, nextDirection: number) => {
    setActive([
      (nextIndex + reviews.length) % reviews.length,
      nextDirection,
    ]);
  };

  const clearArrowFocus = (button: HTMLButtonElement) => {
    // Prevent persistent mobile focus/tap-highlight states after tapping.
    button.blur();
  };

  useEffect(() => {
    if (reviews.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActive(([index]) => [(index + 1) % reviews.length, 1]);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [reviews.length]);

  const variants = useMemo(
    () => ({
      enter: (swipeDirection: number) => ({
        opacity: 0,
        x: reduceMotion ? 0 : swipeDirection * 70,
      }),
      center: {
        opacity: 1,
        x: 0,
      },
      exit: (swipeDirection: number) => ({
        opacity: 0,
        x: reduceMotion ? 0 : swipeDirection * -70,
      }),
    }),
    [reduceMotion],
  );

  const arrowButtonClassName =
    "flex h-9 w-9 cursor-pointer items-center justify-center border-0 bg-white/70 text-black appearance-none select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#aeb7ad] touch-manipulation";

  return (
    <div className="grid items-stretch gap-5 lg:grid-cols-[0.47fr_1fr]">
      <div className="flex min-h-[430px] flex-col justify-between bg-zinc-900 p-7 sm:min-h-[440px] sm:p-8 lg:min-h-[410px] xl:min-h-[400px]">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">
            What Clients Say
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-zinc-300 sm:text-base">
            We have had the privilege of partnering with ambitious clients
            across Calgary. Here is how we helped them succeed.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-6">
          <div className="flex -space-x-3.5">
            {partnerAvatars.map((src, index) => (
              <div
                key={`${src}-${index}`}
                className="relative h-14 w-12 overflow-hidden rounded-sm border border-zinc-700 bg-white shadow-sm"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
            ))}
            <div className="z-10 flex h-14 w-16 items-center justify-center rounded-sm border-2 border-black bg-white text-base font-semibold text-black shadow-sm">
              30+
            </div>
          </div>
          <div className="shrink-0">
            <div className="flex gap-1" aria-label="5 star rating">
              {Array.from({ length: 5 }).map((_, index) => (
                <svg
                  key={index}
                  className="h-5 w-5 fill-white"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path d="m10 1.5 2.5 5.2 5.7.8-4.1 4 1 5.6-5.1-2.7-5.1 2.7 1-5.6-4.1-4 5.7-.8L10 1.5Z" />
                </svg>
              ))}
            </div>
            <p className="mt-2 text-base font-semibold leading-none">
              Trusted by our partners
            </p>
          </div>
        </div>
      </div>

      <figure className="relative min-h-[430px] overflow-hidden bg-[#aeb7ad] text-black sm:min-h-[440px] lg:min-h-[410px] xl:min-h-[400px]">
        <AnimatePresence custom={direction} initial={false} mode="wait">
          <motion.div
            key={activeReview.name}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            className="relative flex min-h-full flex-col p-6 sm:p-8 lg:p-10"
          >
            <blockquote className="max-w-6xl text-xl font-medium leading-snug sm:text-2xl xl:text-[1.75rem]">
              {activeReview.quote}
            </blockquote>
            <figcaption className="mt-auto flex flex-wrap items-center gap-4 pt-8 sm:flex-nowrap sm:gap-6 sm:pt-10 lg:pt-12">
              <div className="flex items-center gap-4">
                <ReviewerAvatar review={activeReview} />
                <div>
                  <p className="text-lg font-semibold">{activeReview.name}</p>
                  <p className="text-sm text-black/60">{activeReview.role}</p>
                </div>
              </div>
            </figcaption>
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute bottom-6 right-6 z-20 sm:bottom-8 sm:right-8 lg:bottom-10 lg:right-10">
          <div className="pointer-events-auto flex gap-2">
            <motion.button
              type="button"
              className={arrowButtonClassName}
              aria-label="Previous review"
              onClick={(event) => {
                goTo(activeIndex - 1, -1);
                clearArrowFocus(event.currentTarget);
              }}
              onPointerUp={(event) => clearArrowFocus(event.currentTarget)}
              onPointerCancel={(event) => clearArrowFocus(event.currentTarget)}
              style={{ WebkitTapHighlightColor: "transparent" }}
              whileTap={reduceMotion ? undefined : { scale: 0.86 }}
              whileHover={
                reduceMotion ? undefined : { backgroundColor: "rgba(255,255,255,0.92)" }
              }
              transition={{ duration: 0.14 }}
            >
              <ArrowIcon direction="left" />
            </motion.button>
            <motion.button
              type="button"
              className={arrowButtonClassName}
              aria-label="Next review"
              onClick={(event) => {
                goTo(activeIndex + 1, 1);
                clearArrowFocus(event.currentTarget);
              }}
              onPointerUp={(event) => clearArrowFocus(event.currentTarget)}
              onPointerCancel={(event) => clearArrowFocus(event.currentTarget)}
              style={{ WebkitTapHighlightColor: "transparent" }}
              whileTap={reduceMotion ? undefined : { scale: 0.86 }}
              whileHover={
                reduceMotion ? undefined : { backgroundColor: "rgba(255,255,255,0.92)" }
              }
              transition={{ duration: 0.14 }}
            >
              <ArrowIcon direction="right" />
            </motion.button>
          </div>
        </div>
      </figure>
    </div>
  );
}

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      {direction === "left" ? (
        <path d="M12.5 4.5 6.5 10l6 5.5" />
      ) : (
        <path d="M7.5 4.5 13.5 10l-6 5.5" />
      )}
    </svg>
  );
}

function ReviewerAvatar({ review }: { review: Review }) {
  if (review.image) {
    return (
      <div className="relative h-12 w-12 overflow-hidden">
        <Image
          src={review.image}
          alt={review.name}
          fill
          sizes="48px"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex h-12 w-12 items-center justify-center bg-slate-600 text-2xl font-medium text-white">
      {review.initial}
    </div>
  );
}
