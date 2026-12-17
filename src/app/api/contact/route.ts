import { NextResponse } from "next/server";

import { site } from "@/lib/site";
import { rateLimit } from "@/lib/rate-limit";
import {
  contactSchemaMessages,
  createContactApiSchema,
  normalizePhone,
} from "@/lib/validation";
import { isLocale, type Locale } from "@/i18n/config";

export const runtime = "nodejs";

type ContactBody = Record<string, unknown>;

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return request.headers.get("x-real-ip") ?? "unknown";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

async function verifyCaptcha(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  try {
    const body = new URLSearchParams({
      secret,
      response: token,
      remoteip: ip,
    });
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      },
    );
    const result = (await response.json()) as { success?: boolean };
    return result.success === true;
  } catch {
    return false;
  }
}

async function sendWithResend(payload: {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phone: string;
  serviceInterest: string;
  message: string;
  locale: Locale;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? site.email;

  if (!apiKey) {
    console.info("[contact] RESEND_API_KEY not set; request accepted in demo mode", {
      locale: payload.locale,
    });
    return true;
  }

  const subject = `[Website] ${payload.companyName} — ${payload.serviceInterest}`;
  const rows: Array<[string, string]> = [
    ["Name", payload.fullName],
    ["Company", payload.companyName],
    ["Email", payload.businessEmail],
    ["Phone", payload.phone],
    ["Service", payload.serviceInterest],
    ["Locale", payload.locale],
  ];

  const html = `<!doctype html><html><body style="font-family:Inter,Arial,sans-serif;color:#141518;line-height:1.6">
    <h2 style="margin:0 0 16px">New B2B consultation request</h2>
    <table style="border-collapse:collapse;width:100%;max-width:560px">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:6px 12px 6px 0;color:#868c98;font-size:12px;text-transform:uppercase;letter-spacing:.08em">${escapeHtml(
              label,
            )}</td><td style="padding:6px 0;font-size:14px">${escapeHtml(value)}</td></tr>`,
        )
        .join("")}
    </table>
    <div style="margin-top:20px;padding:16px;border:1px solid #e5e7eb;border-radius:12px;background:#f7f8fa">
      <p style="margin:0 0 6px;font-size:12px;color:#868c98;text-transform:uppercase;letter-spacing:.08em">Project summary</p>
      <p style="margin:0;font-size:14px;white-space:pre-wrap">${escapeHtml(payload.message)}</p>
    </div>
    <p style="margin-top:20px;font-size:12px;color:#868c98">Sent from ${site.url}</p>
  </body></html>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "NusaVektor Website <website@nusavektor.id>",
      to: [to],
      reply_to: payload.businessEmail,
      subject,
      html,
    }),
  });

  if (!response.ok) {
    console.error("[contact] Resend error", response.status, await response.text());
    return false;
  }

  return true;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request body." },
      { status: 400 },
    );
  }

  const rawLocale = typeof body.locale === "string" ? body.locale : "id";
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "id";
  const messages = contactSchemaMessages[locale];
  const schema = createContactApiSchema(messages);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        issues: parsed.error.issues.map((issue) => ({
          path: issue.path.join("."),
          message: issue.message,
        })),
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  if (data.website) {
    // Honeypot filled: pretend success so bots get no signal, but send nothing.
    return NextResponse.json({ ok: true });
  }

  const captchaOk = await verifyCaptcha(data.captchaToken, ip);
  if (!captchaOk) {
    const captchaMessage =
      locale === "id"
        ? "Verifikasi keamanan gagal. Muat ulang halaman dan coba lagi."
        : "Security verification failed. Reload the page and try again.";
    return NextResponse.json(
      { ok: false, message: captchaMessage },
      { status: 400 },
    );
  }

  const sent = await sendWithResend({
    fullName: data.fullName,
    companyName: data.companyName,
    businessEmail: data.businessEmail,
    phone: normalizePhone(data.phone),
    serviceInterest: data.serviceInterest,
    message: data.message,
    locale,
  });

  if (!sent) {
    return NextResponse.json(
      { ok: false, message: "The request could not be sent. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
