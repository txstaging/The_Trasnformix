"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "@/english/components/impact/Impact.module.css";

export type Step = {
  title: string;
  text: string;
  image: string;
  /** The columns' height in px where the frame's variant runs taller than the
      usual 520 (its copy wraps to a second line). */
  height?: number;
  /** Where that variant's picture starts, in px from the top of the columns;
      without it the picture sits 24px above the bottom. */
  imageTop?: number;
  /** Which part of the picture stays in frame when it is cropped. */
  focus?: string;
};

const AUTOPLAY_MS = 6000;

/** Figma "V2/Steps Accordion — Tech for Good" (5318:4815): four columns, the
    active one open with its copy and its own picture. It advances on its own
    until paused or until a column is picked. */
export function StepsAccordion({ steps, collapsed = 180 }: {
  steps: readonly Step[];
  /** The width of the closed columns, in px: 180 for four steps, 150 for five. */
  collapsed?: number;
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
    <div className={styles.steps}>
      <div className={styles.stepsControls}>
        <button
          type="button"
          className={styles.pauseButton}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          <span className={paused ? styles.playIcon : styles.pauseIcon} aria-hidden="true" />
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <ol
        className={styles.stepColumns}
        style={{
          "--collapsed": `${collapsed / 10}rem`,
          "--cols-h": `${(steps[active].height ?? 520) / 10}rem`,
        } as CSSProperties}
      >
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
                <div
                  className={styles.stepMedia}
                  style={step.imageTop ? ({ "--image-top": `${step.imageTop / 10}rem` } as CSSProperties) : undefined}
                >
                  <Image
                    className={styles.stepImage}
                    src={step.image}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 90vw, 660px"
                    style={step.focus ? { objectPosition: step.focus } : undefined}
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
