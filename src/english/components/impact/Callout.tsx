import { Reveal } from "@/english/components/ui/Reveal";
import styles from "@/english/components/impact/Impact.module.css";

/** Figma "V2/Callout" (4845:7030): a highlighted note with a brand-blue accent
    bar on the reading-start edge. */
export function Callout({ label, text }: { label: string; text: string }) {
  return (
    <Reveal as="aside" className={styles.callout}>
      <span className={styles.calloutBar} aria-hidden="true" />
      <div className={styles.calloutBody}>
        <p className={styles.calloutLabel}>{label}</p>
        <p className={styles.calloutText}>{text}</p>
      </div>
    </Reveal>
  );
}
