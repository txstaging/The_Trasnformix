import { isValidElement, type ReactNode } from "react";
import { trust } from "@/english/components/trust/TrustKit";
import legal from "@/english/components/legal/Legal.module.css";

/* The privacy policy and account deletion pages. Their parts reuse the trust
   pages' numbered layout (trust/TrustKit.tsx) and add what legal copy needs:
   bullet lists, numbered steps, notes, links and a form inside a part. */

export { legal };

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** A paragraph, a bullet list, numbered steps, a highlighted note, or
    ready-made markup (a paragraph with links, say). */
export type Block =
  | string
  | { list: readonly ReactNode[] }
  | { steps: readonly ReactNode[] }
  | { note: ReactNode }
  | ReactNode;

export type LegalClause = { title: string; blocks: readonly Block[] };

export type LegalPart = {
  id: string;
  title: string;
  intro?: readonly Block[];
  clauses?: readonly LegalClause[];
  /** Rendered after the clauses, e.g. the deletion form. */
  extra?: ReactNode;
  tinted?: boolean;
};

/** Whether the block is the { list } / { steps } / { note } shape. */
const shaped = (block: Block, key: "list" | "steps" | "note") =>
  typeof block === "object" && block !== null && !isValidElement(block) && !Array.isArray(block) && key in block;

function BlockView({ block }: { block: Block }) {
  if (typeof block === "string") return <p>{block}</p>;
  if (shaped(block, "list")) {
    const { list } = block as { list: readonly ReactNode[] };
    return (
      <ul className={legal.list}>
        {list.map((item, index) => <li key={index}>{item}</li>)}
      </ul>
    );
  }
  if (shaped(block, "steps")) {
    const { steps } = block as { steps: readonly ReactNode[] };
    return (
      <ol className={legal.steps}>
        {steps.map((item, index) => <li key={index}>{item}</li>)}
      </ol>
    );
  }
  if (shaped(block, "note")) {
    return <p className={legal.note}>{(block as { note: ReactNode }).note}</p>;
  }
  return <>{block as ReactNode}</>;
}

function Blocks({ blocks }: { blocks: readonly Block[] }) {
  return blocks.map((block, index) => <BlockView key={index} block={block} />);
}

function Part({ part, index }: { part: LegalPart; index: number }) {
  const number = index + 1;
  const heading = `${part.id}-heading`;
  return (
    <section id={part.id} className={cx(trust.part, part.tinted && trust.tinted)} aria-labelledby={heading}>
      <div className={trust.split}>
        <header className={trust.header}>
          <span className={trust.number} aria-hidden>
            {String(number).padStart(2, "0")}
          </span>
          <h2 id={heading} className={trust.title}>
            {part.title}
          </h2>
        </header>
        <div className={trust.body}>
          {part.intro && (
            <div className={trust.intro}>
              <Blocks blocks={part.intro} />
            </div>
          )}
          {part.clauses && (
            <ol className={trust.clauses}>
              {part.clauses.map((clause, clauseIndex) => (
                <li key={clause.title} className={trust.clause}>
                  <h3 className={trust.clauseHeading}>
                    <span className={trust.clauseNumber}>
                      {number}.{clauseIndex + 1}
                    </span>
                    <span>{clause.title}</span>
                  </h3>
                  <Blocks blocks={clause.blocks} />
                </li>
              ))}
            </ol>
          )}
          {part.extra}
        </div>
      </div>
    </section>
  );
}

export function LegalParts({ parts }: { parts: readonly LegalPart[] }) {
  return parts.map((part, index) => <Part key={part.id} part={part} index={index} />);
}

/** The page's opening: when it was last updated, the gist, then a link to
    every part. */
export function LegalSummary({ updated, gist, parts }: {
  updated: string;
  gist: readonly string[];
  parts: readonly LegalPart[];
}) {
  return (
    <div className={legal.summary}>
      <p className={legal.updated}>Last updated: {updated}</p>
      {gist.map((paragraph) => (
        <p key={paragraph} className={legal.gist}>{paragraph}</p>
      ))}
      <nav className={legal.contents} aria-labelledby="legal-contents">
        <h2 id="legal-contents" className={legal.contentsTitle}>On this page</h2>
        <ol className={legal.contentsList}>
          {parts.map((part, index) => (
            <li key={part.id}>
              <a className={legal.contentsLink} href={`#${part.id}`}>
                <span className={legal.contentsNumber}>{String(index + 1).padStart(2, "0")}</span>
                {part.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
