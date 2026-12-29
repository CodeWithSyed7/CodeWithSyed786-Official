/**
 * Local tests for api/contact.js — no secrets, no network.
 * Run: node scripts/contact-api-test.mjs
 */
import assert from "node:assert/strict";
import handler, { __resetForTests, escapeHtml } from "../api/contact.js";

let fetchCalls = [];
let fetchBehaviour = async () => ({ ok: true, json: async () => ({ id: "test-id" }) });
globalThis.fetch = async (url, options) => {
  fetchCalls.push({ url: String(url), options });
  return fetchBehaviour(url, options);
};

function mockRes() {
  return {
    statusCode: null,
    body: null,
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
}

const validBody = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "Website enquiry",
  projectType: "Website Development",
  budget: "PKR 15,000",
  message: "I need a website for my shop, please reply.",
  honeypot: "",
  idempotencyKey: "test-key-12345678",
};

function mockReq(overrides = {}) {
  return {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://codewithsyed786-official.vercel.app",
      host: "codewithsyed786-official.vercel.app",
      "x-forwarded-for": "203.0.113.10",
    },
    body: { ...validBody },
    socket: { remoteAddress: "203.0.113.10" },
    ...overrides,
  };
}

function setEnv() {
  process.env.RESEND_API_KEY = "test-key-not-real";
  process.env.CONTACT_TO_EMAIL = "owner@example.com";
  process.env.CONTACT_FROM_EMAIL = "contact@example.com";
  delete process.env.TURNSTILE_SECRET_KEY;
  delete process.env.VITE_TURNSTILE_SITE_KEY;
}

let passed = 0;
async function check(name, fn) {
  __resetForTests();
  fetchCalls = [];
  fetchBehaviour = async () => ({ ok: true, json: async () => ({ id: "test-id" }) });
  setEnv();
  await fn();
  passed += 1;
  console.log(`ok - ${name}`);
}

await check("valid payload accepted by provider returns ok", async () => {
  const res = mockRes();
  await handler(mockReq(), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.ok, true);
  assert.equal(fetchCalls.length, 1);
  assert.equal(fetchCalls[0].url, "https://api.resend.com/emails");
  const sent = JSON.parse(fetchCalls[0].options.body);
  assert.equal(sent.reply_to, "visitor@example.com");
  assert.deepEqual(sent.to, ["owner@example.com"]);
});

await check("provider failure is not fake success", async () => {
  fetchBehaviour = async () => ({ ok: false, json: async () => ({ message: "no" }) });
  const res = mockRes();
  await handler(mockReq(), res);
  assert.equal(res.statusCode, 502);
  assert.equal(res.body.ok, false);
});

await check("missing env returns 503 and sends nothing", async () => {
  delete process.env.RESEND_API_KEY;
  const res = mockRes();
  await handler(mockReq(), res);
  assert.equal(res.statusCode, 503);
  assert.equal(fetchCalls.length, 0);
});

await check("bad method rejected", async () => {
  const res = mockRes();
  await handler(mockReq({ method: "GET" }), res);
  assert.equal(res.statusCode, 405);
});

await check("bad content-type rejected", async () => {
  const req = mockReq();
  req.headers["content-type"] = "text/plain";
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 415);
});

await check("bad origin rejected", async () => {
  const req = mockReq();
  req.headers.origin = "https://evil.example.com";
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 403);
  assert.equal(fetchCalls.length, 0);
});

await check("validation failure rejected, nothing sent", async () => {
  const req = mockReq({ body: { ...validBody, email: "not-an-email", message: "short" } });
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(fetchCalls.length, 0);
});

await check("header injection in subject rejected", async () => {
  const req = mockReq({ body: { ...validBody, subject: "Hi\r\nBcc: x@example.com" } });
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(fetchCalls.length, 0);
});

await check("honeypot filled sends nothing", async () => {
  const req = mockReq({ body: { ...validBody, honeypot: "spam" } });
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(fetchCalls.length, 0);
});

await check("html injection escaped in email html", async () => {
  const req = mockReq({
    body: { ...validBody, name: "<script>alert(1)</script>", message: "<b>hello</b> this is a long enough message" },
  });
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 200);
  const sent = JSON.parse(fetchCalls[0].options.body);
  assert.ok(!sent.html.includes("<script>"));
  assert.ok(sent.html.includes("&lt;script&gt;"));
  assert.equal(escapeHtml('<a href="x">'), "&lt;a href=&quot;x&quot;&gt;");
});

await check("rate limit blocks 6th request in window", async () => {
  for (let i = 0; i < 5; i += 1) {
    const res = mockRes();
    await handler(mockReq({ body: { ...validBody, idempotencyKey: `rate-key-${i}-123456` } }), res);
    assert.equal(res.statusCode, 200);
  }
  const res = mockRes();
  await handler(mockReq({ body: { ...validBody, idempotencyKey: "rate-key-6-123456" } }), res);
  assert.equal(res.statusCode, 429);
});

await check("idempotency duplicate does not resend", async () => {
  const first = mockRes();
  await handler(mockReq(), first);
  assert.equal(first.statusCode, 200);
  const second = mockRes();
  await handler(mockReq(), second);
  assert.equal(second.statusCode, 200);
  assert.equal(second.body.duplicate, true);
  assert.equal(fetchCalls.length, 1);
});

await check("turnstile failure blocks send", async () => {
  process.env.TURNSTILE_SECRET_KEY = "test-secret-not-real";
  fetchBehaviour = async () => ({ ok: true, json: async () => ({ success: false }) });
  const req = mockReq({ body: { ...validBody, turnstileToken: "bad-token" } });
  const res = mockRes();
  await handler(req, res);
  assert.equal(res.statusCode, 400);
  assert.equal(fetchCalls.length, 1);
  assert.ok(fetchCalls[0].url.includes("siteverify"));
});

await check("turnstile site key without secret fails closed", async () => {
  process.env.VITE_TURNSTILE_SITE_KEY = "test-site-key";
  const res = mockRes();
  await handler(mockReq(), res);
  assert.equal(res.statusCode, 503);
  assert.equal(fetchCalls.length, 0);
});

console.log(`\n${passed} contact API tests passed.`);
