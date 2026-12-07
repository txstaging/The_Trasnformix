"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./V2.module.css";

export type Step = { title: string; text: string; image: string };

const AUTOPLAY_MS = 6000;

/** Figma "V2/Steps Accordion": the columns side by side, the active one open
    with its copy and its own picture. It advances on its own until paused or
    until a column is picked. `columnWidth` is the closed columns' design
    width in px (160 for five steps, 180 for four). */
export function StepsAccordion({ steps, columnWidth = 160 }: {
  steps: readonly Step[];
  columnWidth?: number;
}) {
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
    <div className={styles.steps} style={{ "--step-w": `${columnWidth / 10}rem` } as CSSProperties}>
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
                    className={styles.photo}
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
