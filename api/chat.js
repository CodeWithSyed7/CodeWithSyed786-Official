/**
 * Emanflow Digital website chatbot — Vercel serverless function.
 *
 * SECURITY: the AI API key lives ONLY here, on the server, read from
 * Vercel environment variables. It is never sent to the browser and
 * never written in this file or the repo.
 *
 * Works today with NO key: visitors get honest built-in answers about
 * the website, services and projects (see fallbackAnswer below).
 * Add a free key in Vercel (Settings -> Environment Variables) and the
 * same widget upgrades to real AI answers automatically:
 *   GROQ_API_KEY    (recommended, free, no card — console.groq.com/keys)
 *   NVIDIA_API_KEY  (optional alternative — build.nvidia.com)
 * Full steps: docs/AI-CHATBOT-SETUP.md
 */

// ---- Honest facts the bot may use. Edit these if services change. ----
const FACTS = `
Emanflow Digital is a Pakistan-based web studio founded by Syed Eman Ali Shah,
known online as CodeWithSyed786. He is a website developer and 3rd-year
Computer Information Technology (CIT) student in Pakistan.
Services: (1) Website Development — the main service, fast modern responsive
websites for businesses, shops and clinics, with basic SEO and deployment help.
(2) WhatsApp AI agents that answer common customer questions with a human fallback.
(3) Social media marketing and advertising.
Mobile app development is NOT a speciality and is not offered as a main service.
Working projects shown on this site: Eman AI (Islamic knowledge assistant),
Dr. Kinza Saleem (live client portfolio at dr-kinza-portfolio.web.app), and a
Weather App (live city weather with 5-day forecast, Open-Meteo data).
Contact: WhatsApp is the fastest way; there is also a contact form and email
sg541914@gmail.com on this site. Socials: CodeWithSyed786 on Instagram, YouTube,
Facebook, TikTok, Threads and LinkedIn; GitHub CodeWithSyed7.
Public launch prices are listed in the Pricing section of this site: websites
from PKR 7,999, WhatsApp AI setup from PKR 4,999 plus PKR 999/month, social
media from PKR 1,999/month, website check-up PKR 999. Point visitors to the
Pricing section for full packages. Never invent a price, discount, client,
statistic or testimonial beyond what is listed there.
`.trim();

const SYSTEM_PROMPT = `You are the friendly assistant on the Emanflow Digital portfolio website.
Answer ONLY questions about Emanflow Digital, Syed Eman (CodeWithSyed786), his services,
projects, skills and how to contact or hire him, using only these facts:

${FACTS}

Rules:
- Keep answers short (2-4 sentences), warm and plain. Reply in the visitor's language
  (English, Urdu or Roman Urdu).
- If asked anything outside this topic, politely say you can only help with
  Emanflow Digital questions and suggest WhatsApp.
- Never invent prices, clients, numbers, qualifications or links.
- For pricing or starting a project, invite the visitor to message on WhatsApp
  using the green WhatsApp button in this chat.`;

// ---- Built-in answers used when no API key is set (or the AI fails). ----
function fallbackAnswer(question) {
  const q = question.toLowerCase();
  const has = (...words) => words.some((w) => q.includes(w));
  if (has("price", "cost", "rate", "charge", "kitna", "qeemat", "قیمت", "کتنا"))
    return "Clear prices are listed in the Pricing section on this page: websites from PKR 7,999, WhatsApp AI setup from PKR 4,999 plus PKR 999/month, and social media from PKR 1,999/month. Message Syed Eman on WhatsApp and he will confirm the total before any work starts.";
  if (has("whatsapp agent", "whatsapp ai", "chatbot", "bot"))
    return "Yes — Emanflow Digital builds WhatsApp AI agents that answer common customer questions and guide people to the right information, with a human fallback when needed. Tap the WhatsApp button below to discuss yours.";
  if (has("website", "site", "web", "shop", "store", "clinic", "business"))
    return "Website development is Emanflow Digital's main service: fast, modern, mobile-friendly websites for businesses, shops and clinics, with basic SEO and deployment help. Tell Syed Eman about your business on WhatsApp to get started.";
  if (has("social", "marketing", "advertis", "instagram", "facebook", "tiktok", "ads"))
    return "Emanflow Digital also offers social media marketing and advertising: profile and content planning, promotional posts and ads, with consistent branding and links.";
  if (has("project", "eman ai", "kinza", "weather", "portfolio", "work"))
    return "Working projects on this site: Eman AI (Islamic knowledge assistant), Dr. Kinza Saleem (a live client portfolio), and a Weather App with live city weather and a 5-day forecast. See the Projects section for details.";
  if (has("who", "syed", "eman", "about", "student", "study", "کون"))
    return "Syed Eman Ali Shah (CodeWithSyed786) is a website developer and 3rd-year Computer Information Technology student in Pakistan, and the founder of Emanflow Digital.";
  if (has("contact", "hire", "order", "start", "email", "number", "rabta", "رابطہ"))
    return "The fastest way is WhatsApp — use the green button below. You can also use the contact form on this page or email sg541914@gmail.com.";
  if (has("app", "mobile", "android", "ios"))
    return "Mobile app development is not Syed Eman's speciality, so it is not offered as a main service. His main work is website development, plus WhatsApp AI agents and social media marketing.";
  if (has("hello", "hi", "salam", "assalam", "السلام"))
    return "Wa alaikum assalam! Ask me anything about Emanflow Digital's services, projects, or how to get a website made.";
  return "I can help with questions about Emanflow Digital's services (websites, WhatsApp AI agents, social media marketing), Syed Eman's projects, or how to contact him. For anything else, message him directly on WhatsApp using the button below.";
}

// ---- Simple per-IP rate limit (best effort, in-memory). ----
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 12; // 12 messages per minute per visitor is plenty
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return list.length > max;
}

async function askAI(messages) {
  // Groq first (free tier, no card), NVIDIA as an alternative.
  const providers = [
    {
      key: process.env.GROQ_API_KEY,
      url: "https://api.groq.com/openai/v1/chat/completions",
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
    },
    {
      key: process.env.NVIDIA_API_KEY,
      url: "https://integrate.api.nvidia.com/v1/chat/completions",
      model: process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b",
    },
  ].filter((p) => p.key);

  for (const provider of providers) {
    try {
      const res = await fetch(provider.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${provider.key}`,
        },
        body: JSON.stringify({
          model: provider.model,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
          max_tokens: 350,
          temperature: 0.4,
        }),
        signal: AbortSignal.timeout(20000),
      });
      if (!res.ok) continue;
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content?.trim();
      if (text) return text.slice(0, 1500);
    } catch {
      // fall through to next provider / built-in answers
    }
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  // Same-site only: reject cross-site browser calls when Origin is present.
  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ error: "Forbidden" });
      }
    } catch {
      return res.status(403).json({ error: "Forbidden" });
    }
  }
  const contentType = String(req.headers["content-type"] || "");
  if (!contentType.includes("application/json")) {
    return res.status(415).json({ error: "JSON body required" });
  }
  const ip =
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown";
  if (rateLimited(ip)) {
    return res
      .status(429)
      .json({ reply: "Too many messages in a short time. Please wait a minute, or message Syed Eman directly on WhatsApp." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const raw = Array.isArray(body?.messages) ? body.messages : null;
  if (!raw || raw.length === 0 || raw.length > 20) {
    return res.status(400).json({ error: "messages array required" });
  }
  const totalChars = raw.reduce(
    (sum, m) => sum + (typeof m?.content === "string" ? m.content.length : 0),
    0,
  );
  if (totalChars > 8000) {
    return res.status(413).json({ error: "message too large" });
  }
  // Validate + cap history: last 8 turns, plain text only, length-capped.
  const messages = raw
    .slice(-8)
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0,
    )
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 600) }));
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser) {
    return res.status(400).json({ error: "a user message is required" });
  }

  const aiReply = await askAI(messages);
  return res.status(200).json({
    reply: aiReply || fallbackAnswer(lastUser.content),
    mode: aiReply ? "ai" : "builtin",
  });
}
