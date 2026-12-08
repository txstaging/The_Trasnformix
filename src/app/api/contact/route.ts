import { SERVICES } from "@/lib/services";
import { sendFormNotifications } from "@/lib/email-notifications";

/* Receives the contact modal and /contact page forms, validates them, and
   sends customer and company notifications through server-side SMTP. */

const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  website: 300,
  message: 4000,
} as const;

type Submission = {
  form: "modal" | "page";
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  services: string[];
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function parse(body: unknown): Submission | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;

  const submission: Submission = {
    form: input.form === "page" ? "page" : "modal",
    name: text(input.name, LIMITS.name),
    email: text(input.email, LIMITS.email),
    phone: text(input.phone, LIMITS.phone),
    company: text(input.company, LIMITS.company),
    website: text(input.website, LIMITS.website),
    message: text(input.message, LIMITS.message),
    services: Array.isArray(input.services)
      ? input.services.filter((item): item is string =>
          (SERVICES as readonly string[]).includes(item as string),
        )
      : [],
  };

  const digits = submission.phone.replace(/\D/g, "");
  const phoneValid = /^[+\d\s()-]+$/.test(submission.phone) && digits.length >= 7;

  /* The page asks for an email and a message; phone and company are optional
     there, and the reader must accept the privacy terms. */
  const valid =
    submission.name.length >= 2 &&
    (submission.form === "page"
      ? EMAIL.test(submission.email) &&
        submission.message.length > 0 &&
        (!submission.phone || phoneValid) &&
        input.consent === true
      : phoneValid && submission.company.length > 0 && submission.services.length > 0);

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
  const email = submission.email;
  if (!email || !EMAIL.test(email)) {
    return Response.json({ error: "invalid_submission" }, { status: 422 });
  }
  const address = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(address)) return Response.json({ error: "too_many_requests" }, { status: 429 });
  const submittedAt = new Date();
  const rows = [
    { label: "Form", value: submission.form },
    { label: "Name", value: submission.name },
    { label: "Email", value: submission.email },
    { label: "Phone", value: submission.phone || "—" },
    { label: "Company", value: submission.company || "—" },
    { label: "Website", value: submission.website || "—" },
    { label: "Services", value: submission.services.join(", ") || "—" },
    { label: "Message", value: submission.message || "—" },
  ];
  try {
    await sendFormNotifications({
      name: submission.name,
      email,
      subject: `New website contact · ${submission.name}`,
      rows,
      submittedAt,
    });
  } catch (error) {
    console.error("[contact] email delivery failed:", error);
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
