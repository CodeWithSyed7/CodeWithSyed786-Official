# Emanflow Digital — Portfolio of Syed Eman (CodeWithSyed786)



**Emanflow Digital** is a Pakistan-based web studio founded by
**Syed Eman Ali Shah**, known online as **CodeWithSyed786**. It builds
modern websites and social media marketing for small
businesses, shops and clinics. Syed Eman is a website developer and
3rd-year Computer Information Technology student in Pakistan.

- **Live site:** https://codewithsyed786-official.vercel.app
- **Instagram / YouTube / Facebook / TikTok / Threads / LinkedIn:** CodeWithSyed786
- **GitHub:** https://github.com/CodeWithSyed7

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

The contact form posts to `api/contact.js`, a Vercel function that
sends email server-side through Resend (see
`docs/CONTACT-FORM-SETUP.md` for the required environment variables;
without them the form fails honestly and WhatsApp still works).
WhatsApp opens with the message prefilled (the visitor presses send
there), and project cover uploads are saved in the visitor's own
browser — see below.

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
│   ├── styles.css          # design tokens + components (premium dark)
│   ├── data/content.js     # ALL copy: profile, skills, services, projects…
│   ├── lib/coverStore.js   # project cover upload/save (browser storage)
│   └── components/         # Header, Hero (+ HeroSlideshow), About, Projects,
│                           # Skills, Services, Journey, Resume, Contact,
│                           # ClosingCta, Footer, Reveal, SectionHead, icons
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
- **Colours, spacing, layout:** edit `src/styles.css`. The premium-dark
  palette (`--bg: #070b14`, `--accent: #1677ff`, …) is defined at the top
  of the file — change it there and the whole site follows.
- **Sections (About, Projects, Contact…):** each one is a small file in
  `src/components/`, named after the section (for example
  `src/components/Projects.jsx`).
- **Page title and search/social descriptions:** edit `index.html`.

Components read from `content.js`, so normal copy changes never need
component changes.

## Design and content rules

- Look and feel follows the owner's master PRD + two design references
  (2026-12-19): premium dark navy (`#070B14` family), white typography,
  electric blue (`#1677FF`/`#258BFF`) used strategically, real workspace
  photography, compact sections, hero with his portrait on the home page
  (reference 1) and the best components from both references. Dark only —
  no light theme. Subtle scroll reveals and a five-photo hero slideshow;
  no animation libraries.
- Honest positioning only: no invented experience, statistics,
  testimonials, project features or links. Concepts are labelled concepts.
- No floating assistant/voice UI. No fake contact form (email success
  is shown only after the provider accepts; WhatsApp opens prefilled).
- Accessible anchor navigation, visible focus, reduced-motion support.

## Content-verification TODOs

See `docs/REBUILD-NOTES.md` for the full list. In short, before production:

1. Confirm the canonical domain (`codewithsyed786-official.vercel.app` vs
   the older `code-with-syed.vercel.app` referenced by the old bundle).
2. Verify status and add real links for ARVIONEX, Hospital Connect, JARVIS,
   Eman AI and AstraFlow AI when they exist.
3. The contact form sends email through Resend via `api/contact.js`
   once the owner env vars in `docs/CONTACT-FORM-SETUP.md` are set.
4. Decide the fate of the old root `resume.html` (see rebuild notes — the
   new Resume section stands alone and prints to PDF).

## Project cover images

Every project card has a prominent cover area. Two ways to set a cover:

1. **Permanent (for every visitor):** save the screenshot into
   `public/projects/` (e.g. `public/projects/quespry.png`) and set that
   project's `image` field in `src/data/content.js` to
   `"/projects/quespry.png"`. Wide screenshots (~16:10, e.g. 1280×800)
   fit best; they are cropped to fill, never stretched.
2. **Quick preview (no code):** click **Manage covers** in the Projects
   section to upload / replace / remove a cover (JPG, PNG or WebP, max
   8 MB) with a preview before saving. The image is cropped, resized and
   compressed in the browser and saved in **that browser only**
   (IndexedDB) — other visitors won't see it until you use option 1.

With no cover set, the card shows a clean designed placeholder with the
project name — never a fake screenshot.

## Photo credits

Workspace photos are from [Unsplash](https://unsplash.com) under the
Unsplash License (hero slideshow, About, Journey and closing CTA):

- https://images.unsplash.com/photo-1498050108023-c5249f4df085
- https://images.unsplash.com/photo-1461749280684-dccba630e2f6
- https://images.unsplash.com/photo-1555066931-4365d14bab8c
- https://images.unsplash.com/photo-1517180102446-f3ece451e9d8
- https://images.unsplash.com/photo-1587620962725-abab7fe55159
- https://images.unsplash.com/photo-1517694712202-14dd9538aa97
- https://images.unsplash.com/photo-1496181133206-80ce9b88a853
- https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2

Technology logos are served from the Devicon and Simple Icons CDNs, with
a letter fallback if a logo fails to load.

---

© Syed Eman Ali Shah. All rights reserved.
![Portfolio desktop screenshot](portfolio-desktop.png)
## Mobile view

![Portfolio mobile screenshot](portfolio-mobile-v2.png)
