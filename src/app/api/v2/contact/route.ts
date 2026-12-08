import {
  EMAIL_PATTERN,
  LIMITS,
  REQUEST_TYPES,
  SECTOR_OPTIONS,
  isRequestKey,
  isValidPhone,
} from "@/components/v2/contact/options";
import { sendFormNotifications } from "@/lib/email-notifications";

/* Receives the v2 contact form and sends both emails through server-side SMTP. */

type Submission = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  jobTitle: string;
  sector: string;
  requestType: string;
  message: string;
};

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function parse(body: unknown): Submission | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;

  if (!isRequestKey(input.requestType)) return null;

  const submission: Submission = {
    fullName: text(input.fullName, LIMITS.fullName),
    company: text(input.company, LIMITS.company),
    email: text(input.email, LIMITS.email),
    phone: text(input.phone, LIMITS.phone),
    jobTitle: text(input.jobTitle, LIMITS.jobTitle),
    sector: text(input.sector, 40),
    /* Forward the readable label rather than the internal key. */
    requestType: REQUEST_TYPES.find((type) => type.value === input.requestType)!.label,
    message: text(input.message, LIMITS.message),
  };

  const valid =
    submission.fullName.length >= 2 &&
    submission.company.length > 0 &&
    EMAIL_PATTERN.test(submission.email) &&
    isValidPhone(submission.phone) &&
    (SECTOR_OPTIONS as readonly string[]).includes(submission.sector) &&
    submission.message.length > 0 &&
    input.consent === true;

  return valid ? submission : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const submission = parse(body);
  if (!submission) {
    return Response.json({ error: "invalid_submission" }, { status: 422 });
  }

  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(address)) return Response.json({ error: "too_many_requests" }, { status: 429 });

  const submittedAt = new Date();
  try {
    await sendFormNotifications({
      name: submission.fullName,
      email: submission.email,
      subject: `New website contact · ${submission.fullName}`,
      rows: Object.entries({ Form: "v2", ...submission }).map(([label, value]) => ({ label, value })),
      submittedAt,
    });
  } catch (error) {
    console.error("[contact v2] email delivery failed:", error);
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
