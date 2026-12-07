"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import hub from "./Hub.module.css";

export type HubStep = { title: string; text: string; image: string };

const AUTOPLAY_MS = 6000;

/** Figma "V2/Steps Accordion — Creative" (5308:3167): four columns, 01 at the
    right, the active one open with its copy and its own photo. It moves on by
    itself until paused or until a column is picked. */
export function HubSteps({ steps }: { steps: readonly HubStep[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % steps.length), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, steps.length]);

  return (
    <div className={hub.steps}>
      <button type="button" className={hub.pauseButton} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
        <span className={paused ? hub.playIcon : hub.pauseIcon} aria-hidden="true" />
        {paused ? "تشغيل" : "إيقاف مؤقت"}
      </button>
      <ol className={hub.stepColumns}>
        {steps.map((step, index) => {
          const isActive = index === active;
          return (
            <li key={step.title} className={isActive ? `${hub.stepItem} ${hub.stepActive}` : hub.stepItem}>
              <button type="button" className={hub.stepButton} aria-expanded={isActive} onClick={() => setActive(index)}>
                <span className={hub.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                <span className={hub.stepTitle}>{step.title}</span>
                {isActive ? <span className={hub.stepText}>{step.text}</span> : null}
              </button>
              {isActive ? (
                <div className={hub.stepMedia}>
                  <Image className={hub.stepImage} src={step.image} alt="" fill sizes="(max-width: 1024px) 90vw, 660px" />
                </div>
              ) : null}
              {isActive && !paused ? (
                <span
                  key={active}
                  className={hub.stepProgress}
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
