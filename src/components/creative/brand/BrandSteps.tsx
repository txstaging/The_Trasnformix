"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./BrandSteps.module.css";

export type Step = { title: string; text: string; image: string };

const AUTOPLAY_MS = 6000;

/** Figma "V2/Steps Accordion — Brand" (5311:6165): five columns, the active
    one open with its copy and its own picture. It advances on its own until
    paused or until a column is picked. */
export function BrandSteps({ steps }: { steps: readonly Step[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % steps.length),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, steps.length]);

  return (
    <div className={styles.steps}>
      <div className={styles.stepsControls}>
        <button
          type="button"
          className={styles.pauseButton}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          <span className={paused ? styles.playIcon : styles.pauseIcon} aria-hidden="true" />
          {paused ? "تشغيل" : "إيقاف مؤقت"}
        </button>
      </div>
      <ol className={styles.stepColumns}>
        {steps.map((step, index) => {
          const isActive = index === active;
          return (
            <li
              key={step.title}
              className={isActive ? `${styles.stepItem} ${styles.stepActive}` : styles.stepItem}
            >
              <button
                type="button"
                className={styles.stepButton}
                aria-expanded={isActive}
                onClick={() => setActive(index)}
              >
                <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.stepTitle}>{step.title}</span>
                {isActive ? <span className={styles.stepText}>{step.text}</span> : null}
              </button>
              {isActive ? (
                <div className={styles.stepMedia}>
                  <Image
                    className={styles.stepImage}
                    src={step.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 90vw, 600px"
                  />
                </div>
              ) : null}
              {isActive && !paused ? (
                <span
                  key={active}
                  className={styles.stepProgress}
                  aria-hidden="true"
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
