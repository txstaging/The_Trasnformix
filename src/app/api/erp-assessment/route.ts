import { sendFormNotifications, type EmailRow } from "@/lib/email-notifications";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = {
  name: 120,
  jobTitle: 120,
  company: 160,
  email: 254,
  phone: 40,
  answer: 4000,
} as const;

type Assessment = {
  countries: string[];
  sector: string;
  users: string;
  size: string;
  goals: string[];
  functions: string[];
  existingSystems: string;
  manualProcesses: string;
  hasIntegrations: string;
  integrations: string[];
  reportNeeds: string;
  dataSensitivity: string[];
  hosting: string;
  dataLocationTerms: string;
  backupOwner: string;
  projectTiming: string;
  budgetRange: string;
  decisionOwner: string;
  migrateData: string;
  dataReviewer: string;
};

type Submission = {
  name: string;
  jobTitle: string;
  company: string;
  email: string;
  phone: string;
  phoneCountry: string;
  consent: boolean;
  assessment: Assessment;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const strings = (value: unknown, maxItems: number, maxLength: number = LIMITS.answer) =>
  Array.isArray(value)
    ? value.slice(0, maxItems).map((item) => text(item, maxLength)).filter(Boolean)
    : [];

function parse(body: unknown): Submission | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  const raw = input.assessment && typeof input.assessment === "object"
    ? input.assessment as Record<string, unknown>
    : {};

  const submission: Submission = {
    name: text(input.name, LIMITS.name),
    jobTitle: text(input.jobTitle, LIMITS.jobTitle),
    company: text(input.company, LIMITS.company),
    email: text(input.email, LIMITS.email),
    phone: text(input.phone, LIMITS.phone),
    phoneCountry: text(input.phoneCountry, 12),
    consent: input.consent === true,
    assessment: {
      countries: strings(raw.countries, 10, 80),
      sector: text(raw.sector, 100),
      users: text(raw.users, 100),
      size: text(raw.size, 100),
      goals: strings(raw.goals, 3, 120),
      functions: strings(raw.functions, 30, 120),
      existingSystems: text(raw.existingSystems, LIMITS.answer),
      manualProcesses: text(raw.manualProcesses, LIMITS.answer),
      hasIntegrations: text(raw.hasIntegrations, 80),
      integrations: strings(raw.integrations, 20, 120),
      reportNeeds: text(raw.reportNeeds, LIMITS.answer),
      dataSensitivity: strings(raw.dataSensitivity, 20, 120),
      hosting: text(raw.hosting, 120),
      dataLocationTerms: text(raw.dataLocationTerms, 80),
      backupOwner: text(raw.backupOwner, 120),
      projectTiming: text(raw.projectTiming, 100),
      budgetRange: text(raw.budgetRange, 120),
      decisionOwner: text(raw.decisionOwner, 200),
      migrateData: text(raw.migrateData, 80),
      dataReviewer: text(raw.dataReviewer, 160),
    },
  };

  const { assessment } = submission;
  const phoneDigits = submission.phone.replace(/\D/g, "");
  const phoneValid = /^[+\d\s()-]+$/.test(submission.phone) && phoneDigits.length >= 7 && phoneDigits.length <= 15;
  const valid =
    submission.name.length >= 2 &&
    submission.jobTitle.length > 0 &&
    submission.company.length > 0 &&
    EMAIL.test(submission.email) &&
    phoneValid &&
    submission.consent &&
    assessment.countries.length > 0 &&
    assessment.sector.length > 0 &&
    assessment.users.length > 0 &&
    assessment.size.length > 0 &&
    assessment.goals.length > 0 &&
    assessment.functions.length > 0 &&
    assessment.hasIntegrations.length > 0 &&
    (assessment.hasIntegrations !== "نعم" || assessment.integrations.length > 0) &&
    assessment.dataSensitivity.length > 0 &&
    assessment.hosting.length > 0 &&
    assessment.dataLocationTerms.length > 0 &&
    assessment.backupOwner.length > 0 &&
    assessment.projectTiming.length > 0 &&
    assessment.budgetRange.length > 0 &&
    assessment.decisionOwner.length > 0 &&
    assessment.migrateData.length > 0;

  return valid ? submission : null;
}

function makeRows(submission: Submission): EmailRow[] {
  const { assessment } = submission;
  const list = (items: string[]) => items.join("، ") || "—";
  const optional = (value: string) => value || "—";

  return [
    { label: "النموذج", value: "تقييم احتياجات ERP" },
    { label: "اسم جهة التواصل", value: submission.name },
    { label: "المسمى الوظيفي", value: submission.jobTitle },
    { label: "الشركة", value: submission.company },
    { label: "البريد الإلكتروني", value: submission.email },
    { label: "رقم الجوال", value: submission.phone },
    { label: "دولة ومفتاح الاتصال", value: optional(submission.phoneCountry) },
    { label: "الدول التي سيستخدم فيها النظام", value: list(assessment.countries) },
    { label: "قطاع المؤسسة", value: assessment.sector },
    { label: "عدد المستخدمين المتوقع", value: assessment.users },
    { label: "حجم المؤسسة", value: assessment.size },
    { label: "أهداف المشروع", value: list(assessment.goals) },
    { label: "وظائف ERP المطلوبة", value: list(assessment.functions) },
    { label: "الأنظمة والملفات الحالية", value: optional(assessment.existingSystems) },
    { label: "العمليات اليدوية المراد استبدالها", value: optional(assessment.manualProcesses) },
    { label: "هل توجد تكاملات خارجية؟", value: assessment.hasIntegrations },
    { label: "التكاملات المطلوبة", value: list(assessment.integrations) },
    { label: "احتياجات التقارير والموافقات", value: optional(assessment.reportNeeds) },
    { label: "حساسية البيانات", value: list(assessment.dataSensitivity) },
    { label: "نموذج الاستضافة", value: assessment.hosting },
    { label: "اشتراطات موقع البيانات", value: assessment.dataLocationTerms },
    { label: "مسؤول الخوادم والنسخ الاحتياطية", value: assessment.backupOwner },
    { label: "الموعد المستهدف للبدء", value: assessment.projectTiming },
    { label: "نطاق الميزانية", value: assessment.budgetRange },
    { label: "صاحب قرار اختيار النظام", value: assessment.decisionOwner },
    { label: "ترحيل البيانات", value: assessment.migrateData },
    { label: "مسؤول مراجعة البيانات", value: optional(assessment.dataReviewer) },
    { label: "الموافقة على استخدام البيانات", value: "تمت الموافقة" },
  ];
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const submission = parse(body);
  if (!submission) return Response.json({ error: "invalid_submission" }, { status: 422 });

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(address)) return Response.json({ error: "too_many_requests" }, { status: 429 });

  try {
    await sendFormNotifications({
      name: submission.name,
      email: submission.email,
      subject: `New ERP assessment submission · ${submission.name}`,
      rows: makeRows(submission),
      submittedAt: new Date(),
      language: "en",
      customerSubject: "تم استلام تقييم احتياجات ERP | ترانسفورمكس",
    });
  } catch (error) {
    console.error("[erp-assessment] email delivery failed:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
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
