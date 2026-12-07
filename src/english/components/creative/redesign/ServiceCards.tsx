import Image from "next/image";
import type { CSSProperties } from "react";
import { SectorButton } from "@/english/components/sections/sectors/SectorButton";
import { Reveal } from "@/english/components/ui/Reveal";
import styles from "@/english/components/creative/redesign/Redesign.module.css";

export type ServiceCard = {
  title: string;
  text: string;
  image: string;
  /** The card's height on the artboard, in px; the frames draw 505 unless
      a card hugs its copy. */
  height?: number;
};

/** The stacked service cards the 2026-11 creative frames draw (Figma
    "Service Card", 5307:44363): the copy and a blue call on the start edge,
    a 600 × 340 photo beside it. The call opens the contact form, as the
    e-commerce page's does. */
export function ServiceCards({ items, action = "Learn about the service" }: {
  items: readonly ServiceCard[];
  action?: string;
}) {
  return (
    <ul className={styles.cards}>
      {items.map((item) => (
        <Reveal
          as="li"
          key={item.title}
          className={styles.card}
          style={item.height ? ({ "--card-h": `${item.height / 10}rem` } as CSSProperties) : undefined}
        >
          <div className={styles.cardBody}>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardText}>{item.text}</p>
            <SectorButton className={styles.cardButton}>
              {action}
              <Image className={styles.arrow} src="/images/ecommerce/icon-arrow-light.svg" alt="" width={20} height={20} />
            </SectorButton>
          </div>
          <div className={styles.cardMedia}>
            <Image className={styles.photo} src={item.image} alt="" fill sizes="(max-width: 1024px) 90vw, 600px" />
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
