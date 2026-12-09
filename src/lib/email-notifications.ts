import { createTransport } from "nodemailer";

export type EmailRow = { label: string; value: string };

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);

export async function sendFormNotifications({
  name,
  email,
  subject,
  rows,
  submittedAt,
  language = "en",
  customerSubject,
  customerMessage,
  recipient: to,
}: {
  name: string;
  email: string;
  subject: string;
  rows: EmailRow[];
  submittedAt: Date;
  language?: "en" | "ar";
  customerSubject?: string;
  /** Replaces the default "we received your message" reply. The paragraphs
      follow the greeting; the heading tops the HTML version. */
  customerMessage?: { heading: string; paragraphs: string[] };
  /** The team inbox, when it is not COMPANY_NOTIFICATION_EMAIL. */
  recipient?: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.MAIL_FROM || user;
  const recipient = to || process.env.COMPANY_NOTIFICATION_EMAIL || "go2222nada@gmail.com";
  if (!host || !user || !pass || !from) throw new Error("Email service is not configured");

  const transport = createTransport({
    host,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true" || Number(process.env.SMTP_PORT || 587) === 465,
    auth: { user, pass },
  });
  const timestamp = submittedAt.toLocaleString(language === "ar" ? "ar" : "en", {
    dateStyle: "medium", timeStyle: "short", timeZone: "UTC",
  }) + " UTC";
  const greeting = language === "ar" ? `مرحبًا ${name}،` : `Hello ${name},`;
  const signature = language === "ar" ? "فريق Transformix" : "The Transformix team";
  const customer = {
    from: { name: "Transformix", address: from },
    to: email,
    subject: customerSubject ?? "We received your message | Transformix",
    text: customerMessage
      ? [greeting, ...customerMessage.paragraphs, signature].join("\n\n")
      : language === "ar"
        ? `مرحبًا ${name}،\nشكرًا لتواصلك معنا. وصلنا طلبك وسيراجعه فريق Transformix.\n\nفريق Transformix`
        : `Hello ${name},\n\nThank you for contacting Transformix. We have received your message, and our team will review it and get back to you soon.\n\nThe Transformix team`,
    html: customerMessage
      ? `<div dir="${language === "ar" ? "rtl" : "ltr"}" style="margin:0;padding:32px 16px;background:#f5f7fb;font-family:Arial,sans-serif;color:#18243a"><div style="max-width:600px;margin:auto;background:white;border-radius:12px;overflow:hidden"><div style="padding:24px 28px;background:#142441;color:white"><strong style="color:#9cbcff">TRANSFORMIX</strong></div><div style="padding:28px"><h1 style="font-size:22px">${escapeHtml(customerMessage.heading)}</h1><p>${escapeHtml(greeting)}</p>${customerMessage.paragraphs.map((paragraph) => `<p style="line-height:1.7">${escapeHtml(paragraph)}</p>`).join("")}<p style="color:#667085">${escapeHtml(signature)}</p></div></div></div>`
      : `<div style="margin:0;padding:32px 16px;background:#f5f7fb;font-family:Arial,sans-serif;color:#18243a"><div style="max-width:600px;margin:auto;background:white;border-radius:12px;overflow:hidden"><div style="padding:24px 28px;background:#142441;color:white"><strong style="color:#9cbcff">TRANSFORMIX</strong></div><div style="padding:28px"><h1 style="font-size:22px">${language === "ar" ? "شكرًا لتواصلك معنا" : "Thank you for contacting us"}</h1><p>${language === "ar" ? `مرحبًا ${escapeHtml(name)}، وصلنا طلبك وسيراجعه فريقنا. سنتواصل معك قريبًا.` : `Hello ${escapeHtml(name)}, we have received your message. Our team will review it and get back to you soon.`}</p><p style="color:#667085">Transformix</p></div></div></div>`,
  };
  const company = {
    from: { name: "Transformix Website", address: from },
    to: recipient,
    replyTo: { name, address: email },
    subject,
    text: [...rows.map(({ label, value }) => `${label}:\n${value}`), `Submitted: ${timestamp}`].join("\n\n"),
    html: `<div style="font-family:Arial,sans-serif;max-width:680px;margin:auto;color:#18243a"><h2 style="padding:20px;background:#142441;color:white">Transformix · New website request</h2><table style="width:100%;border-collapse:collapse">${rows.map(({ label, value }) => `<tr><th style="text-align:left;padding:12px;border-bottom:1px solid #ddd">${escapeHtml(label)}</th><td style="padding:12px;border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}<tr><th style="text-align:left;padding:12px">Submitted</th><td style="padding:12px">${escapeHtml(timestamp)}</td></tr></table></div>`,
  };
  const results = await Promise.allSettled([
    transport.sendMail(customer),
    transport.sendMail(company),
  ]);
  const failed = results.flatMap((result, index) => result.status === "rejected" ? [index === 0 ? "customer" : "company"] : []);
  if (failed.length) throw new Error(`Notification delivery failed: ${failed.join(", ")}`);
}
