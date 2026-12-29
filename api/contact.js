/**
 * Secure contact form endpoint (Vercel serverless, POST /api/contact).
 *
 * Email is sent server-side through Resend. Secrets live only in Vercel
 * environment variables: RESEND_API_KEY, CONTACT_TO_EMAIL,
 * CONTACT_FROM_EMAIL and (when configured) TURNSTILE_SECRET_KEY.
 * Success is returned only after Resend accepts the message; every
 * failure is a generic error and never a fake success.
 */
import { createHash } from "node:crypto";

const MAX_BODY_BYTES = 16384;
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const IDEMPOTENCY_WINDOW_MS = 24 * 60 * 60 * 1000;
const PROJECT_TYPES = [
  "Website Development",
  "Social Media Marketing",
  "Website Repairing",
  "Other",
];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const IDEMPOTENCY_KEY_RE = /^[A-Za-z0-9_-]{8,128}$/;

// Best-effort per-instance state. This resets on cold start and is not
// shared between instances; see docs/CONTACT-FORM-SETUP.md for the
// persistent (Upstash / Vercel KV) owner setup.
const rateBuckets = new Map(); // hashedIp -> number[] timestamps
const acceptedKeys = new Map(); // idempotencyKey -> expiry timestamp
const pendingKeys = new Set();

export function __resetForTests() {
  rateBuckets.clear();
  acceptedKeys.clear();
  pendingKeys.clear();
}

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function cleanLine(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function validatePayload(body) {
  const errors = {};
  const data = {
    name: cleanLine(body.name),
    email: cleanLine(body.email),
    subject: cleanLine(body.subject),
    projectType: cleanLine(body.projectType) || "Website Development",
    budget: cleanLine(body.budget),
    message: typeof body.message === "string" ? body.message.trim() : "",
  };
  for (const field of ["name", "email", "subject", "budget", "projectType"]) {
    if (/[\r\n]/.test(data[field])) errors[field] = "invalid";
  }
  if (!data.name || data.name.length > 80) errors.name = "invalid";
  if (!EMAIL_RE.test(data.email) || data.email.length > 120) errors.email = "invalid";
  if (data.subject.length > 120) errors.subject = "invalid";
  if (data.budget.length > 60) errors.budget = "invalid";
  if (!PROJECT_TYPES.includes(data.projectType)) errors.projectType = "invalid";
  if (data.message.length < 10 || data.message.length > 2000) errors.message = "invalid";
  return { data, errors };
}

function originAllowed(req) {
  const origin = req.headers?.origin;
  if (!origin) return true; // non-browser clients; other checks still apply
  let url;
  try {
    url = new URL(origin);
  } catch {
    return false;
  }
  const host = req.headers?.host;
  if (host && url.host === host) return true;
  if (url.protocol === "https:" && url.hostname === "codewithsyed786-official.vercel.app") return true;
  if (
    url.protocol === "https:" &&
    /^codewithsyed786-official-[a-z0-9-]+\.vercel\.app$/.test(url.hostname)
  ) {
    return true;
  }
  if (
    url.protocol === "http:" &&
    (url.hostname === "localhost" || url.hostname === "127.0.0.1")
  ) {
    return true;
  }
  return false;
}

function clientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded) return forwarded.split(",")[0].trim();
  return req.socket?.remoteAddress || "unknown";
}

function rateLimited(ip, now) {
  const key = createHash("sha256").update(ip).digest("hex");
  const recent = (rateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  return false;
}

async function verifyTurnstile(secret, token, ip) {
  if (!token || typeof token !== "string") return false;
  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!res.ok) return false;
    const data = await res.json().catch(() => ({}));
    return data.success === true;
  } catch {
    return false;
  }
}

function buildEmail(data) {
  const subject = data.subject || "Project enquiry — CodeWithSyed786 portfolio";
  const lines = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Project type: ${data.projectType}${data.budget ? ` · Budget: ${data.budget}` : ""}`,
    "",
    data.message,
  ];
  const html = [
    `<p><strong>Name:</strong> ${escapeHtml(data.name)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(data.email)}</p>`,
    `<p><strong>Project type:</strong> ${escapeHtml(data.projectType)}${
      data.budget ? ` · <strong>Budget:</strong> ${escapeHtml(data.budget)}` : ""
    }</p>`,
    `<p>${escapeHtml(data.message).replaceAll("\n", "<br>")}</p>`,
  ].join("\n");
  return { subject, text: lines.join("\n"), html };
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const fail = (status) =>
    res.status(status).json({ ok: false, error: "Message could not be sent. Please try again or use WhatsApp." });

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return fail(405);
  }
  const contentType = String(req.headers?.["content-type"] || "").toLowerCase();
  if (!contentType.startsWith("application/json")) return fail(415);
  if (!originAllowed(req)) return fail(403);

  const declaredLength = Number(req.headers?.["content-length"] || 0);
  if (declaredLength > MAX_BODY_BYTES) return fail(413);

  let body = req.body;
  if (typeof body === "string") {
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) return fail(413);
    try {
      body = JSON.parse(body);
    } catch {
      return fail(400);
    }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400);
  if (JSON.stringify(body).length > MAX_BODY_BYTES) return fail(413);

  // Honeypot: filled means a bot. Never send, never fake success.
  const honeypot = body.honeypot ?? body._honey ?? body.companyWebsite ?? "";
  if (typeof honeypot === "string" && honeypot.trim()) return fail(400);

  const now = Date.now();
  const ip = clientIp(req);
  if (rateLimited(ip, now)) return fail(429);

  const { data, errors } = validatePayload(body);
  if (Object.keys(errors).length > 0) return fail(400);

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !toEmail || !fromEmail || !EMAIL_RE.test(toEmail) || !EMAIL_RE.test(fromEmail)) {
    return fail(503);
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (!turnstileSecret && process.env.VITE_TURNSTILE_SITE_KEY) return fail(503);
  if (turnstileSecret) {
    const ok = await verifyTurnstile(turnstileSecret, body.turnstileToken, ip);
    if (!ok) return fail(400);
  }

  const rawKey = req.headers?.["idempotency-key"] || body.idempotencyKey || "";
  const idempotencyKey =
    typeof rawKey === "string" && IDEMPOTENCY_KEY_RE.test(rawKey) ? rawKey : "";
  if (idempotencyKey) {
    const expiry = acceptedKeys.get(idempotencyKey);
    if (expiry && expiry > now) {
      return res.status(200).json({ ok: true, duplicate: true });
    }
    if (pendingKeys.has(idempotencyKey)) return fail(409);
    pendingKeys.add(idempotencyKey);
  }

  try {
    const email = buildEmail(data);
    const headers = {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    };
    if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
    const providerRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers,
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const providerData = await providerRes.json().catch(() => ({}));
    if (!providerRes.ok || !providerData.id) return fail(502);
    if (idempotencyKey) {
      acceptedKeys.set(idempotencyKey, now + IDEMPOTENCY_WINDOW_MS);
    }
    return res.status(200).json({ ok: true });
  } catch {
    return fail(502);
  } finally {
    if (idempotencyKey) pendingKeys.delete(idempotencyKey);
  }
}
