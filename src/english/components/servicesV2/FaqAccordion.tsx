"use client";

import Image from "next/image";
import { useId, useState } from "react";
import styles from "@/english/components/servicesV2/V2.module.css";

export type Faq = { question: string; answer: string };

/** Figma "V2/FAQ Item": a card per question with a blue plus that turns into a
    minus when its answer opens. The first one starts open, as drawn. */
export function FaqAccordion({ items }: { items: readonly Faq[] }) {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className={styles.faqList}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <li key={item.question} className={styles.faqItem}>
            <button
              type="button"
              className={styles.faqButton}
              aria-expanded={isOpen}
              aria-controls={`${uid}-${index}`}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span className={styles.faqQuestion}>{item.question}</span>
              <span className={styles.faqToggle} aria-hidden="true">
                <Image
                  src={`/images/services/v2-icons/faq-${isOpen ? "minus" : "plus"}.svg`}
                  alt=""
                  width={18}
                  height={18}
                />
              </span>
            </button>
            <div id={`${uid}-${index}`} role="region" className={styles.faqAnswer} hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
