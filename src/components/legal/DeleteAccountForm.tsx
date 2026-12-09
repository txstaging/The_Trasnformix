"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { PillButton } from "@/components/ui/PillButton";
import styles from "@/components/contact/ContactForm.module.css";
import { APPS, PRIVACY_EMAIL, type DeletionScope, type DeletionService } from "@/lib/legal";
import legal from "./Legal.module.css";

type FormState = {
  name: string;
  email: string;
  phone: string;
  service: DeletionService | "";
  scope: DeletionScope;
  details: string;
  confirm: boolean;
  /** The hidden trap field; people leave it empty. */
  company: string;
};

type Field = Exclude<keyof FormState, "company">;
type Errors = Partial<Record<Field, string>>;

const EMPTY: FormState = {
  name: "",
  email: "",
  phone: "",
  service: "",
  scope: "account",
  details: "",
  confirm: false,
  company: "",
};

const SERVICES: { value: DeletionService; label: string }[] = [
  ...APPS.map((app) => ({ value: app, label: `تطبيق ${app}` })),
  { value: "website", label: "موقع Transformix" },
  { value: "other", label: "خدمة أخرى أو لست متأكدًا" },
];

const SCOPES: { value: DeletionScope; title: string; hint: string }[] = [
  {
    value: "account",
    title: "حذف الحساب وجميع بياناته",
    hint: "يُغلق الحساب نهائيًا وتُحذف البيانات المرتبطة به.",
  },
  {
    value: "data",
    title: "حذف بيانات محددة فقط",
    hint: "يبقى حسابك فعّالًا، ونحذف البيانات التي تحددها.",
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (form: FormState): Errors => {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "من فضلك أدخل اسمك كما هو في الحساب.";
  if (!EMAIL.test(form.email.trim())) errors.email = "من فضلك أدخل البريد الإلكتروني المسجّل في الحساب.";
  const phone = form.phone.trim();
  if (phone && (!/^[+\d\s()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    errors.phone = "من فضلك أدخل رقم جوال صحيحًا أو اترك الحقل فارغًا.";
  }
  if (!form.service) errors.service = "من فضلك اختر التطبيق أو الخدمة.";
  if (form.scope === "data" && !form.details.trim()) {
    errors.details = "من فضلك حدد البيانات التي تريد حذفها.";
  }
  if (!form.confirm) errors.confirm = "يلزم تأكيد أنك صاحب الحساب لإرسال الطلب.";
  return errors;
};

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** The /account-deletion request form. It posts to /api/account-deletion,
    which emails the team and sends the requester a reference number. */
export function DeleteAccountForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => (current[key as Field] ? { ...current, [key]: undefined } : current));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/account-deletion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, language: "ar" }),
      });
      if (response.status === 429) throw new Error("busy");
      if (!response.ok) throw new Error(String(response.status));
      const result = (await response.json()) as { reference?: string };
      setReference(result.reference ?? "");
      setForm(EMPTY);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message === "busy"
          ? "أرسلت عدة طلبات خلال وقت قصير. حاول مرة أخرى بعد 10 دقائق."
          : `تعذّر إرسال طلبك الآن. حاول مرة أخرى، أو راسلنا على ${PRIVACY_EMAIL}`,
      );
    } finally {
      setSubmitting(false);
    }
  };

  const id = (field: Field) => `${uid}-${field}`;
  const errorId = (field: Field) => `${uid}-${field}-error`;
  const fieldProps = (field: Field) => ({
    id: id(field),
    "data-field": field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? errorId(field) : undefined,
  });
  const fieldError = (field: Field) =>
    errors[field] ? (
      <p id={errorId(field)} className={styles.error}>
        {errors[field]}
      </p>
    ) : null;

  if (reference !== null) {
    return (
      <div className={cx(styles.card, styles.done)} role="status">
        <h3 className={styles.title}>استلمنا طلبك</h3>
        {reference && <p className={legal.reference}>{reference}</p>}
        <p className={styles.doneText}>
          أرسلنا إلى بريدك تأكيدًا بالرقم المرجعي. سيتواصل معك فريقنا خلال 7 أيام عمل
          للتحقق من ملكية الحساب، ثم ننفّذ الطلب خلال 30 يومًا. لن نطلب منك كلمة المرور أبدًا.
        </p>
        <button type="button" className={styles.again} onClick={() => setReference(null)}>
          إرسال طلب آخر
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.card} onSubmit={onSubmit} noValidate>
      <h3 className={styles.title}>نموذج طلب حذف الحساب</h3>

      <fieldset className={legal.choices}>
        <legend className={legal.choicesLegend}>ماذا تريد أن تحذف؟ *</legend>
        {SCOPES.map((scope) => (
          <label key={scope.value} className={legal.choice}>
            <input
              className={legal.radio}
              type="radio"
              name={`${uid}-scope`}
              value={scope.value}
              checked={form.scope === scope.value}
              onChange={() => update("scope", scope.value)}
            />
            <span className={legal.choiceText}>
              <span className={legal.choiceTitle}>{scope.title}</span>
              <span className={legal.choiceHint}>{scope.hint}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={id("service")}>
          التطبيق أو الخدمة *
        </label>
        <select
          {...fieldProps("service")}
          className={cx(styles.input, legal.select, errors.service && styles.inputError)}
          required
          value={form.service}
          onChange={(event) => update("service", event.target.value as DeletionService)}
        >
          <option value="" disabled>
            اختر التطبيق أو الخدمة التي أنشأت فيها حسابك
          </option>
          {SERVICES.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </select>
        {fieldError("service")}
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={id("name")}>
            الاسم الكامل *
          </label>
          <input
            {...fieldProps("name")}
            className={cx(styles.input, errors.name && styles.inputError)}
            type="text"
            autoComplete="name"
            placeholder="اسمك كما هو في الحساب"
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
          />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={id("email")}>
            البريد الإلكتروني المسجّل *
          </label>
          <input
            {...fieldProps("email")}
            className={cx(styles.input, styles.ltr, errors.email && styles.inputError)}
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder="name@example.com"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
          />
          {fieldError("email")}
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={id("phone")}>
          رقم الجوال المسجّل (اختياري)
        </label>
        <input
          {...fieldProps("phone")}
          className={cx(styles.input, errors.phone && styles.inputError)}
          type="tel"
          dir="ltr"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+966 5X XXX XXXX"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
        <p className={legal.hint}>أضفه إذا كان حسابك مرتبطًا برقم جوال، ليسهل علينا التحقق.</p>
        {fieldError("phone")}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={id("details")}>
          {form.scope === "data" ? "البيانات التي تريد حذفها *" : "ملاحظات أو سبب الطلب (اختياري)"}
        </label>
        <textarea
          {...fieldProps("details")}
          className={cx(styles.input, styles.textarea, errors.details && styles.inputError)}
          placeholder={
            form.scope === "data"
              ? "مثال: صورة الملف الشخصي، سجل المشاركات، رقم الجوال…"
              : "أي معلومة تساعدنا في العثور على حسابك، أو سبب رغبتك في الحذف."
          }
          required={form.scope === "data"}
          value={form.details}
          onChange={(event) => update("details", event.target.value)}
        />
        {fieldError("details")}
      </div>

      <div className={legal.trap} aria-hidden>
        <label htmlFor={`${uid}-company`}>اترك هذا الحقل فارغًا</label>
        <input
          id={`${uid}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.consent}>
          <input
            {...fieldProps("confirm")}
            className={cx(styles.checkbox, errors.confirm && styles.inputError)}
            type="checkbox"
            checked={form.confirm}
            onChange={(event) => update("confirm", event.target.checked)}
          />
          <span>
            أؤكد أنني صاحب هذا الحساب، وأفهم أن حذف الحساب نهائي ولا يمكن التراجع عنه بعد تنفيذه.
          </span>
        </label>
        {fieldError("confirm")}
      </div>

      {submitError && (
        <p role="alert" className={styles.submitError}>
          {submitError}
        </p>
      )}

      <div className={styles.actions}>
        <PillButton type="submit" className={cx(styles.submit, legal.danger)} disabled={submitting}>
          {submitting ? "جارٍ الإرسال…" : "إرسال طلب الحذف"}
        </PillButton>
      </div>
    </form>
  );
}
