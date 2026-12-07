"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./Redesign.module.css";

export type Step = { title: string; text: string; image: string };

const AUTOPLAY_MS = 6000;

/** Figma "V2/Steps Accordion" of the creative service frames (5311:4608,
    5311:4832, 5311:5056): the columns side by side, the active one open with
    its copy and its own photo. It advances on its own until paused or until a
    column is picked. Four steps keep 180px columns, six keep 140px. */
export function StepsAccordion({ steps }: { steps: readonly Step[] }) {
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
    <div className={styles.steps} style={{ "--collapsed": steps.length > 4 ? "14rem" : "18rem" } as CSSProperties}>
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
      <ol className={styles.columns}>
        {steps.map((step, index) => {
          const isActive = index === active;
          return (
            <li key={step.title} className={isActive ? `${styles.step} ${styles.stepActive}` : styles.step}>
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
                    sizes="(max-width: 1024px) 90vw, 660px"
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
