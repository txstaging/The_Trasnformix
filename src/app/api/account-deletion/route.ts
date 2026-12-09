import { randomBytes } from "node:crypto";
import { sendFormNotifications } from "@/lib/email-notifications";
import {
  DELETION_SCOPES,
  DELETION_SERVICES,
  PRIVACY_EMAIL,
  type DeletionScope,
  type DeletionService,
} from "@/lib/legal";

/* Receives the /account-deletion form (both languages). It deletes nothing
   itself: it gives the request a reference, emails the team the details and
   tells the requester what happens next. The team then confirms ownership
   from the registered email or phone before deleting, as the page promises. */

const LIMITS = { name: 120, email: 254, phone: 40, details: 2000 } as const;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Submission = {
  language: "ar" | "en";
  name: string;
  email: string;
  phone: string;
  service: DeletionService;
  scope: DeletionScope;
  details: string;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const oneOf = <T extends string>(options: readonly T[], value: unknown) =>
  options.find((option) => option === value);

function parse(body: unknown): Submission | "spam" | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  /* A field people never see; bots fill it in. */
  if (text(input.company, 200)) return "spam";

  const service = oneOf(DELETION_SERVICES, input.service);
  const scope = oneOf(DELETION_SCOPES, input.scope);
  const submission = {
    language: input.language === "en" ? "en" : "ar",
    name: text(input.name, LIMITS.name),
    email: text(input.email, LIMITS.email),
    phone: text(input.phone, LIMITS.phone),
    details: text(input.details, LIMITS.details),
  } as const;
  if (!service || !scope) return null;

  const phoneValid =
    !submission.phone ||
    (/^[+\d\s()-]+$/.test(submission.phone) && submission.phone.replace(/\D/g, "").length >= 7);
  const valid =
    submission.name.length >= 2 &&
    EMAIL.test(submission.email) &&
    phoneValid &&
    (scope === "account" || submission.details.length > 0) &&
    input.confirm === true;

  return valid ? { ...submission, service, scope } : null;
}

/** DEL-YYYYMMDD-XXXXXX: the date and six random characters. */
const reference = (date: Date) =>
  `DEL-${date.toISOString().slice(0, 10).replace(/-/g, "")}-${randomBytes(3).toString("hex").toUpperCase()}`;

const SERVICE_LABELS: Record<DeletionService, { ar: string; en: string }> = {
  "TX EVENTS": { ar: "تطبيق TX EVENTS", en: "TX EVENTS app" },
  "TX HUB": { ar: "تطبيق TX HUB", en: "TX HUB app" },
  TRAMS: { ar: "تطبيق TRAMS", en: "TRAMS app" },
  "SPORT PLANET": { ar: "تطبيق SPORT PLANET", en: "SPORT PLANET app" },
  website: { ar: "موقع Transformix", en: "Transformix website" },
  other: { ar: "خدمة أخرى أو غير متأكد", en: "Another service, or not sure" },
};

function customerMessage(submission: Submission, ref: string) {
  const service = SERVICE_LABELS[submission.service][submission.language];
  if (submission.language === "ar") {
    return {
      subject: `استلمنا طلب حذف بياناتك (${ref}) | Transformix`,
      message: {
        heading: "استلمنا طلبك",
        paragraphs: [
          `وصلنا طلب ${submission.scope === "account" ? "حذف حسابك وبياناته" : "حذف جزء من بياناتك"} في ${service}، ورقمه المرجعي: ${ref}.`,
          "للتأكد من أنك صاحب الحساب، سيتواصل معك فريقنا من بريد Transformix الرسمي أو عبر رقم الجوال المسجّل خلال 7 أيام عمل. لن نطلب منك كلمة المرور أبدًا.",
          "بعد التحقق، ننفّذ الطلب خلال 30 يومًا ونرسل إليك تأكيدًا عند اكتماله. إذا لم تقدّم هذا الطلب، فتجاهل هذه الرسالة أو أبلغنا بالرد عليها.",
        ],
      },
    };
  }
  return {
    subject: `We received your deletion request (${ref}) | Transformix`,
    message: {
      heading: "We received your request",
      paragraphs: [
        `We received your request to ${submission.scope === "account" ? "delete your account and its data" : "delete some of your data"} in the ${service}. Your reference is ${ref}.`,
        "To make sure you own the account, our team will contact you from an official Transformix email address, or on your registered phone number, within 7 business days. We will never ask for your password.",
        "Once verified, we complete the request within 30 days and email you when it is done. If you did not make this request, ignore this email or reply to let us know.",
      ],
    },
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const submission = parse(body);
  if (submission === "spam") return Response.json({ ok: true });
  if (!submission) return Response.json({ error: "invalid_submission" }, { status: 422 });

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(address)) return Response.json({ error: "too_many_requests" }, { status: 429 });

  const submittedAt = new Date();
  const ref = reference(submittedAt);
  const { subject, message } = customerMessage(submission, ref);
  const rows = [
    { label: "Reference", value: ref },
    { label: "Request", value: submission.scope === "account" ? "Delete account and all its data" : "Delete some data, keep the account" },
    { label: "App or service", value: SERVICE_LABELS[submission.service].en },
    { label: "Name", value: submission.name },
    { label: "Registered email", value: submission.email },
    { label: "Registered phone", value: submission.phone || "—" },
    { label: "Details", value: submission.details || "—" },
    { label: "Page language", value: submission.language },
    { label: "Next step", value: "Verify ownership from the registered email or phone within 7 business days, then complete within 30 days and email the requester." },
  ];

  try {
    await sendFormNotifications({
      name: submission.name,
      email: submission.email,
      subject: `Account deletion request ${ref} · ${SERVICE_LABELS[submission.service].en}`,
      rows,
      submittedAt,
      language: submission.language,
      customerSubject: subject,
      customerMessage: message,
      recipient: PRIVACY_EMAIL,
    });
  } catch (error) {
    console.error("[account-deletion] email delivery failed:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true, reference: ref });
}

const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map<string, number[]>();
function tooMany(key: string) {
  const now = Date.now();
  const hits = (recent.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(key, hits);
  return hits.length > 5;
}
