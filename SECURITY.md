# Security Policy

This is a static portfolio website (React + Vite) hosted on Vercel.
There is no server, database, login or user account system.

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

## Reporting
Found a security issue? Please contact the owner via the website's
contact section or WhatsApp instead of exploiting it. Thank you.
