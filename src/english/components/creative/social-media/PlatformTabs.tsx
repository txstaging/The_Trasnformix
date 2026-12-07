"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "@/english/components/creative/social-media/SocialV2.module.css";

export type PlatformTab = {
  title: string;
  text: string;
  icon: string;
  image: string;
};

/** Figma "V2/Tabs Showcase — Social Platforms" (5074:10127): the seven
    platforms as a list, the picked one shown beside it on its own photo. */
export function PlatformTabs({ items }: { items: readonly PlatformTab[] }) {
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <div className={styles.tabs}>
      <ul className={styles.tabList} role="tablist" aria-orientation="vertical">
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <li key={item.title} role="presentation">
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="social-platform-preview"
                id={`social-platform-tab-${index}`}
                className={isActive ? `${styles.tab} ${styles.tabActive}` : styles.tab}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
              >
                <span className={styles.tabIcon}>
                  <Image src={item.icon} alt="" width={20} height={20} />
                </span>
                <span className={styles.tabLabel}>{item.title}</span>
                <Image
                  className={styles.tabArrow}
                  src="/images/sustainability/icon-arrow-blue.svg"
                  alt=""
                  width={18}
                  height={18}
                />
              </button>
            </li>
          );
        })}
      </ul>
      <div
        id="social-platform-preview"
        role="tabpanel"
        aria-labelledby={`social-platform-tab-${active}`}
        className={styles.preview}
      >
        <Image
          key={current.image}
          className={styles.cover}
          src={current.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 90vw, 600px"
        />
        <div className={styles.previewBody}>
          <span className={styles.previewIcon}>
            <Image src={current.icon} alt="" width={26} height={26} />
          </span>
          <h3 className={styles.previewTitle}>{current.title}</h3>
          <p className={styles.previewText}>{current.text}</p>
        </div>
      </div>
    </div>
  );
}
