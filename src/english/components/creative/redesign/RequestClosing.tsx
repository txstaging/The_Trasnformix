import { Reveal } from "@/english/components/ui/Reveal";
import { ServiceRequestForm } from "@/english/components/services/ServiceRequestForm";
import type { PartnershipFormId } from "@/english/lib/partnerships";
import styles from "@/english/components/creative/redesign/Redesign.module.css";

type RequestClosingProps = {
  id: string;
  /** The form's id, so calls further up can drop to it. */
  formId: string;
  title: string;
  /** One paragraph, or several drawn as lines of a single text. */
  text: string | readonly string[];
  /** Which request form the card holds; the creative services' by default. */
  form?: PartnershipFormId;
};

/** The closing card of the 2026-11 creative frames (Figma 5336:5093): the
    call on the start edge, the "بيانات الطلب" request form beside it. */
export function RequestClosing({ id, formId, title, text, form = "creativeService" }: RequestClosingProps) {
  return (
    <Reveal className={styles.request}>
      <div className={styles.requestCopy}>
        <h2 id={id} className={styles.requestTitle}>
          {title}
        </h2>
        {typeof text === "string" ? (
          <p className={styles.requestText}>{text}</p>
        ) : (
          <div className={styles.requestText}>
            {text.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        )}
      </div>
      <div className={styles.requestForm}>
        <ServiceRequestForm id={formId} title={"Request details"} form={form} path="business" />
      </div>
    </Reveal>
  );
}

/** The closing card on its own 100px band, as the frames' "Closing" sections
    draw it. */
export function RequestSection({ sectionId, ...props }: RequestClosingProps & { sectionId?: string }) {
  return (
    <section id={sectionId} className={styles.closingSection} aria-labelledby={props.id}>
      <RequestClosing {...props} />
    </section>
  );
}
