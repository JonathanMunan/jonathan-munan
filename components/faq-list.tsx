"use client";

import { useState } from "react";
import { AnimatedFaqItem } from "@/components/animated-faq-item";

type Faq = {
  question: string;
  answer: string;
};

type FaqListProps = {
  items: Faq[];
};

export function FaqList({ items }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-rule border-y border-ink">
      {items.map((item, index) => (
        <AnimatedFaqItem
          key={item.question}
          question={item.question}
          answer={item.answer}
          isOpen={openIndex === index}
          onToggle={() =>
            setOpenIndex((current) => (current === index ? null : index))
          }
        />
      ))}
    </div>
  );
}
