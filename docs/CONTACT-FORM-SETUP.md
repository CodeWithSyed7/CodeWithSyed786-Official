# Contact Form Setup (Resend)

The contact form posts JSON to `POST /api/contact` (`api/contact.js`, a
Vercel serverless function). The function validates the message, then
sends email server-side through Resend. The browser never sees any API
key, and success is shown only after Resend accepts the message. If
anything is missing or fails, the visitor sees a generic error, their
text stays in the form, and the WhatsApp button still works.

## Environment variables (Vercel → Settings → Environment Variables)

Set these for Preview and Production. Never commit real values.

| Name | Required | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | Resend API key (server-side only) |
| `CONTACT_TO_EMAIL` | Yes | Inbox that receives enquiries — use the existing profile email from `src/data/content.js` |
| `CONTACT_FROM_EMAIL` | Yes | Sender on a Resend-verified domain, e.g. `contact@your-domain` |
| `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile secret key (server-side only) |
| `VITE_TURNSTILE_SITE_KEY` | Optional | Turnstile site key (public, shown in browser) |

Turnstile is all-or-nothing: set both keys or neither. If the site key
is set without the secret, the endpoint fails closed (generic 503)
instead of accepting unverified messages.

## Owner setup checklist

1. **Resend account + verified domain**
   - Create a Resend account and add your sending domain.
   - Add the DNS records Resend shows for that domain: SPF (TXT),
     DKIM (CNAME/TXT records), and a DMARC TXT record
     (`v=DMARC1; p=none; rua=mailto:<your inbox>` to start).
   - Wait until Resend marks the domain **Verified**. Until then,
     `CONTACT_FROM_EMAIL` on that domain will be rejected by Resend
     and the form will honestly show an error.
   - Create an API key with sending access and put it in Vercel as
     `RESEND_API_KEY`. Do not paste it in chat or code.
2. **Vercel env vars** — add the table above, then redeploy so the
   function picks them up. `VITE_TURNSTILE_SITE_KEY` needs a rebuild
   (it is baked into the frontend at build time).
3. **Turnstile (optional, recommended)**
   - Cloudflare dashboard → Turnstile → Add widget for the production
     domain (and preview domain if you want it on previews).
   - Put the site key in `VITE_TURNSTILE_SITE_KEY` and the secret in
     `TURNSTILE_SECRET_KEY`.
4. **Persistent rate limit (optional, recommended)**
   - The built-in limit (5 messages / 10 minutes / IP) and the
     idempotency store are per-instance memory: they reset on cold
     start and are not shared between instances.
   - For a persistent limit, create a free Upstash Redis (or Vercel
     KV) database, add its REST URL/token as env vars, and move the
     counters in `api/contact.js` to that store. No code change is
     included for this yet because no such store is configured.

## Protections in the endpoint

- POST + `application/json` only; body size capped at 16 KB.
- Origin check: production domain, this project's Vercel preview
  domains, same-host, and localhost for development.
- Validation on frontend and backend (name, email, subject, project
  type, budget, message length limits; CRLF/header injection rejected).
- Honeypot field: filled = rejected, nothing sent.
- HTML escaping in the email body; plain-text version included;
  visitor email is `reply_to` only after validation.
- Rate limit 5/10 min per hashed IP; idempotency key per submission
  attempt (retry of the same attempt does not send twice; the key is
  also passed to Resend).
- Generic errors only; no provider details, secrets, or message
  content in responses or logs. `Cache-Control: no-store`.

## Testing

- Local, no secrets: `node scripts/contact-api-test.mjs`
  (mocked Resend/Turnstile; covers validation, honeypot, injection,
  rate limit, idempotency, provider failure, missing env).
- Preview: open the Vercel preview, submit the form. Without env vars
  you should see the honest error and your text preserved. With env
  vars set on Preview, submit once and confirm the email arrives and
  reply-to is your test address. Submit the same message again quickly
  to see the cooldown/rate-limit behaviour.
