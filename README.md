# CodeWithSyed786 — Portfolio (editable rebuild)

Personal portfolio of **Syed Eman Ali Shah**, a Computer Information
Technology student and frontend developer focused on responsive web
development, React, JavaScript, TypeScript and practical AI-assisted projects.

- **Live site:** https://codewithsyed786-official.vercel.app
- **GitHub:** https://github.com/CodeWithSyed7
- **LinkedIn:** https://www.linkedin.com/in/CodeWithSyed786

## Status: rebuild on a separate branch

The previous version of this repository contained only a compiled production
bundle — the original editable source was not available. This is a fresh,
newly authored **React + Vite + JavaScript** rebuild (plain JavaScript on
purpose — see below) that reuses verified
content (projects, skills, resume facts, public links) and presents every
project at its actual stage.

**Deployment gate:** this rebuild must not be merged into `main` or deployed
to production without the repository owner's explicit approval. The compiled
production site remains the safety net until a preview build has been
reviewed and approved.

## Develop

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev        # local development server
npm run build      # production build into dist/
npm run preview    # preview the production build locally
npm run smoke      # sanity-check dist/ output (title, meta, assets)
```

No environment variables are required. There is no backend and no contact
form service configured — contact is via email, WhatsApp and social links.

## Structure

```text
.
├── index.html              # SEO metadata, theme init, JSON-LD
├── public/
│   ├── favicon.svg
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── styles.css          # design tokens + components (light/dark)
│   ├── data/content.js     # ALL copy: profile, skills, services, projects…
│   └── components/         # Header, Hero (+ HeroSlideshow), About, Skills,
│                           # Services, Projects, Journey, Resume, Contact,
│                           # Footer, ThemeToggle, Reveal, SectionHead
├── scripts/smoke-check.mjs # dependency-free build sanity check
├── docs/REBUILD-NOTES.md   # decisions, unknowns, verification TODOs
├── vercel.json             # Vite framework, dist output, SPA rewrite
└── package.json
```

## Editing this site yourself

This project uses plain **HTML, CSS, JavaScript and React** — no
TypeScript, nothing hard to read. The owner is learning JavaScript/React,
so the code is deliberately kept simple and commented.

- **Words, projects, skills, links:** edit `src/data/content.js`. Almost
  everything visitors read lives in that one file. Change the text between
  the quotes and save; to add a project, copy an existing `{ ... }` block.
- **Colours, spacing, layout:** edit `src/styles.css`. The colours for the
  light and dark themes are the `--bg`, `--ink`, `--accent`, … variables
  at the top of the file — change them there and the whole site follows.
- **Sections (About, Projects, Contact…):** each one is a small file in
  `src/components/`, named after the section (for example
  `src/components/Projects.jsx`).
- **Page title and search/social descriptions:** edit `index.html`.

Components read from `content.js`, so normal copy changes never need
component changes.

## Design and content rules

- Look and feel follows the original live site (owner request,
  2026-12-19): dark-first, shining blue/cyan/teal gradients, soft glow,
  glass surfaces, floating pill navigation, serif display type, a tech
  marquee, compact sections and rich CSS animation (hero slideshow of five
  programming photos, word-by-word heading, scroll reveals, card spotlight
  and portrait tilt). Light theme keeps the shine with contrast-checked
  colours. No animation libraries — CSS plus two tiny pointer hooks.
- Honest positioning only: no invented experience, statistics,
  testimonials, project features or links. Concepts are labelled concepts.
- No floating assistant/voice UI. No fake contact form.
- Accessible anchor navigation, visible focus, reduced-motion support,
  persistent light/dark theme (saved choice, else dark — the signature look).

## Content-verification TODOs

See `docs/REBUILD-NOTES.md` for the full list. In short, before production:

1. Confirm the canonical domain (`codewithsyed786-official.vercel.app` vs
   the older `code-with-syed.vercel.app` referenced by the old bundle).
2. Verify status and add real links for ARVIONEX, Hospital Connect, JARVIS,
   Eman AI and AstraFlow AI when they exist.
3. Decide whether a contact-form service should be configured; until then
   the site intentionally links to email/WhatsApp instead.
4. Decide the fate of the old root `resume.html` (see rebuild notes — the
   new Resume section stands alone and prints to PDF).

## Photo credits

Hero background photos are from [Unsplash](https://unsplash.com) under the
Unsplash License:

- https://images.unsplash.com/photo-1498050108023-c5249f4df085
- https://images.unsplash.com/photo-1461749280684-dccba630e2f6
- https://images.unsplash.com/photo-1555066931-4365d14bab8c
- https://images.unsplash.com/photo-1517180102446-f3ece451e9d8
- https://images.unsplash.com/photo-1587620962725-abab7fe55159

---

© Syed Eman Ali Shah. All rights reserved.
