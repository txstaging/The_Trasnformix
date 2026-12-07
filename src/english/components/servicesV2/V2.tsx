import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Values } from "@/english/components/careers/forms";
import { PrefillLink } from "@/english/components/services/ServiceRequestForm";
import { Reveal } from "@/english/components/ui/Reveal";
import styles from "@/english/components/servicesV2/V2.module.css";

/* The V2 service-page pieces; see V2.module.css. */

export { styles as v2 };

const ICONS = "/images/services/v2-icons";

export type Cta = {
  label: string;
  href: string;
  /** Answers a request form further down takes up when this call is used. */
  values?: Values;
  /** Leaves the site, so it opens in a new tab. */
  external?: boolean;
};

type Look = "primary" | "light" | "outline" | "link";

const LOOKS: Record<Look, string> = {
  primary: `${styles.button} ${styles.buttonPrimary}`,
  light: `${styles.button} ${styles.buttonLight}`,
  outline: `${styles.button} ${styles.buttonOutline}`,
  link: styles.link,
};

/** The artboard's arrow-forward icon: white on blue, dark on white, blue on a link. */
const ARROW_FOR: Record<Look, string> = {
  primary: "arrow-light",
  light: "arrow-dark",
  outline: "arrow-light",
  link: "arrow-blue",
};

/** A call: a pill or a text link, ending in the forward arrow. */
export function CtaLink({ cta, look = "primary" }: { cta: Cta; look?: Look }) {
  const content = (
    <>
      {cta.label}
      <Image className={styles.arrow} src={`${ICONS}/${ARROW_FOR[look]}.svg`} alt="" width={20} height={20} />
    </>
  );
  if (cta.values) {
    return (
      <PrefillLink href={cta.href} values={cta.values} className={LOOKS[look]}>
        {content}
      </PrefillLink>
    );
  }
  if (cta.external) {
    return (
      <a href={cta.href} className={LOOKS[look]} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={cta.href} className={LOOKS[look]}>
      {content}
    </Link>
  );
}

/** A full-width section on the artboard's 1240px column. */
export function V2Section({ id, labelledBy, tinted, tight, loose, snug, children }: {
  id?: string;
  labelledBy: string;
  /** 32px between the introduction and what follows rather than 48px. */
  snug?: boolean;
  /** 60px between the introduction and what follows rather than 48px. */
  loose?: boolean;
  /** The pale card ground the artboard gives some sections. */
  tinted?: boolean;
  /** 80px above and below rather than 100px. */
  tight?: boolean;
  children: ReactNode;
}) {
  const classes = [styles.section, tinted && styles.tinted, tight && styles.tight].filter(Boolean).join(" ");
  return (
    <section id={id} className={classes} aria-labelledby={labelledBy}>
      <div className={[styles.inner, loose && styles.innerLoose, snug && styles.innerSnug].filter(Boolean).join(" ")}>
        {children}
      </div>
    </section>
  );
}

/** A centred title with the lead the artboard sets under it. */
export function V2Intro({ id, title, text, large, spaced }: {
  id: string;
  title: string;
  text?: ReactNode;
  /** The 40px title over an 18px lead, as the software capabilities draw it. */
  large?: boolean;
  /** 48px between the title and the lead rather than 12px. */
  spaced?: boolean;
}) {
  return (
    <div className={[styles.intro, large && styles.introLarge, spaced && styles.introSpaced].filter(Boolean).join(" ")}>
      <Reveal as="h2" id={id} className={styles.title}>
        {title}
      </Reveal>
      {text && (
        <Reveal as="div" className={`${styles.lead} ${styles.leadStack}`} delay={60}>
          {text}
        </Reveal>
      )}
    </div>
  );
}

/** The 700px photo banner: the title and its lead on the dark end of a blue
    wash, with up to two calls. */
export function V2Banner({ id, image, crop, title, text, actions }: {
  id: string;
  image: string;
  /** Where the artboard crops a photo wider than the banner: its width, and
      its offset from the left and the top, in percent of the banner, and the
      photo's own pixel size. */
  crop?: { width: number; left: number; top: number; size: readonly [number, number] };
  title: string;
  text: string;
  actions: readonly { cta: Cta; look: Look }[];
}) {
  return (
    <section className={styles.hero} aria-labelledby={id}>
      <div className={styles.heroMedia} aria-hidden="true">
        {crop ? (
          <Image
            className={styles.heroCrop}
            src={image}
            alt=""
            width={crop.size[0]}
            height={crop.size[1]}
            preload
            sizes="145vw"
            style={{ left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%` }}
          />
        ) : (
          <Image className={styles.heroImage} src={image} alt="" fill preload sizes="100vw" />
        )}
      </div>
      <div className={styles.heroCopy}>
        <Reveal as="h1" id={id} className={styles.heroTitle}>
          {title}
        </Reveal>
        <Reveal as="p" className={styles.heroText} delay={60}>
          {text}
        </Reveal>
        <Reveal className={styles.heroActions} delay={120}>
          {actions.map(({ cta, look }) => (
            <CtaLink key={cta.label} cta={cta} look={look} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export type Row = { image: string; title: string; text: string | readonly string[]; cta?: Cta };

/** Service rows (Figma "Service Card"): the scope beside a 600 × 340 photo. */
export function V2Rows({ items, heights }: {
  items: readonly Row[];
  /** Where the artboard fixes each row's height, in px, instead of letting its
      copy set it (the tourism service cards). */
  heights?: readonly number[];
}) {
  return (
    <ul className={heights ? `${styles.rows} ${styles.rowsFixed}` : styles.rows}>
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          className={styles.row}
          style={heights?.[index] ? { minHeight: `${heights[index] / 10}rem` } : undefined}
        >
          <div className={styles.rowBody}>
            <h3 className={styles.rowTitle}>{item.title}</h3>
            <div className={styles.rowText}>
              {(typeof item.text === "string" ? [item.text] : item.text).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {item.cta && <CtaLink cta={item.cta} />}
          </div>
          <div className={styles.rowMedia}>
            <Image
              className={styles.photo}
              src={item.image}
              alt=""
              fill
              sizes="(max-width: 1024px) 90vw, 600px"
            />
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export type Info = { icon: string; title: string; text: string; cta?: Cta };

/** Information cards (Figma "Capability card"): an icon chip beside the title,
    the text and, where the artboard draws one, a link. Two to a row. */
export function V2Info({ items, rowHeights }: {
  items: readonly Info[];
  /** Where the artboard fixes each row of two cards, in px (the tourism
      audience paths). */
  rowHeights?: readonly number[];
}) {
  return (
    <ul className={rowHeights ? `${styles.infoGrid} ${styles.infoGridSpaced}` : styles.infoGrid}>
      {items.map((item, index) => (
        <Reveal
          as="li"
          key={item.title}
          className={styles.info}
          delay={(index % 2) * 80}
          style={rowHeights?.[Math.floor(index / 2)] ? { minHeight: `${rowHeights[Math.floor(index / 2)] / 10}rem` } : undefined}
        >
          <div className={styles.infoHead}>
            <span className={styles.chip} aria-hidden="true">
              <Image src={`${ICONS}/icon-${item.icon}.svg`} alt="" width={22} height={22} />
            </span>
            <h3 className={styles.infoTitle}>{item.title}</h3>
          </div>
          <p className={styles.infoText}>{item.text}</p>
          {item.cta && <CtaLink cta={item.cta} look="link" />}
        </Reveal>
      ))}
    </ul>
  );
}
