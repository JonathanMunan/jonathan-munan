"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type AnimatedFaqItemProps = {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
};

export function AnimatedFaqItem({
  question,
  answer,
  isOpen,
  onToggle,
}: AnimatedFaqItemProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="py-5">
      <button
        type="button"
        className="flex w-full cursor-pointer items-center justify-between gap-6 text-left text-lg font-medium"
        aria-expanded={isOpen}
        onClick={onToggle}
        suppressHydrationWarning
      >
        <span>{question}</span>
        <span
          className={`font-mono text-2xl font-normal text-ash-ink transition-transform ${
            isOpen ? "rotate-45" : ""
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-3 max-w-3xl text-base leading-7 text-ink-soft">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
