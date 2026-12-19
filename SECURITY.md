# Security Policy

This is a static portfolio website (React + Vite) hosted on Vercel.
There is no database, login or user account system. The only server code
is `api/chat.js`, a Vercel function for the website chatbot; its AI key
lives only in Vercel environment variables, never in code or the browser.

## Protections in place
- Security headers via `vercel.json`: Content-Security-Policy,
  X-Content-Type-Options, Referrer-Policy, X-Frame-Options,
  Permissions-Policy, HSTS, COOP.
- No secrets or API keys in the code.
- Contact form: validation, length limits, honeypot, submit cooldown;
  messages are delivered by FormSubmit, WhatsApp is an alternative.
- Project cover uploads stay in the visitor's own browser (IndexedDB),
  are type/size validated and re-encoded; nothing is uploaded to a server.
- External links use rel="noopener noreferrer".
- Chat API: POST + JSON only, same-site Origin check, message count/size
  caps, per-IP rate limit, generic errors, no-store responses.
- Weather page escapes outside API text before rendering it.

## Reporting
Found a security issue? Please contact the owner via the website's
contact section or WhatsApp instead of exploiting it. Thank you.
