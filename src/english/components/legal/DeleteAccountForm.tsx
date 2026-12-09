"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { PillButton } from "@/english/components/ui/PillButton";
import styles from "@/english/components/contact/ContactForm.module.css";
import { APPS, PRIVACY_EMAIL, type DeletionScope, type DeletionService } from "@/lib/legal";
import legal from "@/english/components/legal/Legal.module.css";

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
  ...APPS.map((app) => ({ value: app, label: `${app} app` })),
  { value: "website", label: "Transformix website" },
  { value: "other", label: "Another service, or not sure" },
];

const SCOPES: { value: DeletionScope; title: string; hint: string }[] = [
  {
    value: "account",
    title: "Delete my account and all its data",
    hint: "The account is closed for good and its data is deleted.",
  },
  {
    value: "data",
    title: "Delete specific data only",
    hint: "Your account stays active; we delete the data you list.",
  },
];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (form: FormState): Errors => {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name as it appears on the account.";
  if (!EMAIL.test(form.email.trim())) errors.email = "Please enter the email address registered to the account.";
  const phone = form.phone.trim();
  if (phone && (!/^[+\d\s()-]+$/.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    errors.phone = "Please enter a valid phone number, or leave it empty.";
  }
  if (!form.service) errors.service = "Please choose the app or service.";
  if (form.scope === "data" && !form.details.trim()) {
    errors.details = "Please list the data you want deleted.";
  }
  if (!form.confirm) errors.confirm = "Please confirm you own the account to send the request.";
  return errors;
};

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

/** The /en/account-deletion request form. It posts to /api/account-deletion,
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
        body: JSON.stringify({ ...form, language: "en" }),
      });
      if (response.status === 429) throw new Error("busy");
      if (!response.ok) throw new Error(String(response.status));
      const result = (await response.json()) as { reference?: string };
      setReference(result.reference ?? "");
      setForm(EMPTY);
    } catch (error) {
      setSubmitError(
        error instanceof Error && error.message === "busy"
          ? "You sent several requests in a short time. Please try again in 10 minutes."
          : `We couldn't send your request just now. Please try again, or email us at ${PRIVACY_EMAIL}`,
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
        <h3 className={styles.title}>We received your request</h3>
        {reference && <p className={legal.reference}>{reference}</p>}
        <p className={styles.doneText}>
          We emailed you a confirmation with this reference. Our team will contact you within 7
          business days to verify you own the account, then complete the request within 30 days.
          We will never ask for your password.
        </p>
        <button type="button" className={styles.again} onClick={() => setReference(null)}>
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} className={styles.card} onSubmit={onSubmit} noValidate>
      <h3 className={styles.title}>Account deletion request</h3>

      <fieldset className={legal.choices}>
        <legend className={legal.choicesLegend}>What do you want to delete? *</legend>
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
          App or service *
        </label>
        <select
          {...fieldProps("service")}
          className={cx(styles.input, legal.select, errors.service && styles.inputError)}
          required
          value={form.service}
          onChange={(event) => update("service", event.target.value as DeletionService)}
        >
          <option value="" disabled>
            Choose where you created your account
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
            Full name *
          </label>
          <input
            {...fieldProps("name")}
            className={cx(styles.input, errors.name && styles.inputError)}
            type="text"
            autoComplete="name"
            placeholder="Your name as it appears on the account"
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
          />
          {fieldError("name")}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={id("email")}>
            Registered email *
          </label>
          <input
            {...fieldProps("email")}
            className={cx(styles.input, errors.email && styles.inputError)}
            type="email"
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
          Registered phone number (optional)
        </label>
        <input
          {...fieldProps("phone")}
          className={cx(styles.input, errors.phone && styles.inputError)}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+966 5X XXX XXXX"
          value={form.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
        <p className={legal.hint}>Add it if your account uses a phone number; it helps us verify you.</p>
        {fieldError("phone")}
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={id("details")}>
          {form.scope === "data" ? "Data you want deleted *" : "Notes or reason (optional)"}
        </label>
        <textarea
          {...fieldProps("details")}
          className={cx(styles.input, styles.textarea, errors.details && styles.inputError)}
          placeholder={
            form.scope === "data"
              ? "For example: profile photo, participation history, phone number…"
              : "Anything that helps us find your account, or why you're leaving."
          }
          required={form.scope === "data"}
          value={form.details}
          onChange={(event) => update("details", event.target.value)}
        />
        {fieldError("details")}
      </div>

      <div className={legal.trap} aria-hidden>
        <label htmlFor={`${uid}-company`}>Leave this field empty</label>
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
            I confirm I own this account, and I understand that deleting it is permanent and cannot be
            undone once completed.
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
          {submitting ? "Sending…" : "Send deletion request"}
        </PillButton>
      </div>
    </form>
  );
}
