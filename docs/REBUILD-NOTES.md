# Rebuild notes — CodeWithSyed786 portfolio

Date: 2026-12-19. Branch work only; nothing here is merged or deployed
without the owner's explicit approval.

## Why a rebuild

Phase 1 audit found that `main` contains a mirrored compiled production
bundle (minified JS/CSS) with no `package.json`, `src/`, build config, tests
or CI. The owner confirmed the original editable source is not available and
approved a fresh rebuild on a separate branch. This directory is that
rebuild: newly authored React + Vite + JavaScript, reusing only verified
content from the audit (identity, public links, featured projects, skill
evidence, resume facts). It is a reimplementation, not a recovery of the
original source, and it does not copy files from the old bundle.

## Decisions

- **Stack:** React + Vite + plain JavaScript, no runtime dependencies
  beyond `react`/`react-dom`. System font stack (no webfont downloads)
  for speed and a natural, non-template feel.
- **Plain JavaScript, deliberately (owner instruction):** the owner is
  learning JavaScript/React and asked for code that is "easy to
  understand, easy to editable" — no hard languages. The rebuild was
  first written in TypeScript and then converted: all `.tsx` → `.jsx`,
  `content.ts` → `content.js`, `vite.config.ts` → `vite.config.js`;
  interfaces/annotations removed; `tsconfig.json`, `vite-env.d.ts` and
  the `typescript`/`@types/*` packages deleted; build is now just
  `vite build`. Editing guide: text/projects/skills in
  `src/data/content.js`, colours/layout in `src/styles.css` (theme
  variables at the top), sections in `src/components/*.jsx`, title/SEO
  in `index.html`. (TypeScript still appears in the *content* as a skill
  he is learning — that is honest copy, not the site's stack.)
- **Design (revised 2026-12-19, owner feedback):** the first rebuild felt
  too big/long with "no feeling". The owner asked for the feel of his
  current live site — premium, unique, shining colours, compact
  small-but-amazing layout. Now: dark-first blue/cyan/teal gradients,
  glow blobs, glass cards and floating pill navigation, serif display
  type, tech marquee (fed by the same skills data), gradient-ring portrait
  with floating badges and pointer tilt, card cursor-spotlight, scroll
  progress hairline, active-section nav highlighting, glowing journey
  timeline. Light theme keeps the shine with contrast-checked colours
  (fixing the old site's washed-out light mode). All honest content,
  structure, SEO and accessibility from the first rebuild are unchanged;
  still no JARVIS assistant, fake form, stats or testimonials.
- **Layout:** compact sections (much tighter vertical rhythm), pill
  eyebrows, three-column service/project/concept cards on desktop,
  two-column skills/journey, concept projects in a clearly separated,
  dashed-border group.
- **Hero slideshow (owner request):** five programming photos from Unsplash
  slide horizontally + crossfade every ~5s behind a strong solid veil
  (88–92% opacity, stronger on mobile) so text contrast never depends on
  the photo. Dot buttons with aria-labels, pause on hover/focus/hidden
  tab/out-of-view, static first frame under `prefers-reduced-motion`,
  first image eager/`fetchPriority="high"`, rest lazy, `srcSet` 800w/1600w,
  preconnect to `images.unsplash.com`. Credits in README + footer. The veil
  is now a blue/cyan gradient so the photos shine through more, while text
  contrast stays independent of the photo.
- **Motion:** hero heading slides in word by word on load; section headings
  and content slide in from alternating sides (24–36px, ~620ms, once) via
  IntersectionObserver. Transform/opacity only, `overflow-x: clip`, fully
  disabled under reduced motion.
- **Copy:** plain, specific, first-person; no template phrases
  ("passionate", "seamless", "cutting-edge", …), no symmetrical
  three-card-everything, small personal details ("learning TypeScript
  properly, one project at a time") instead of adjectives.
- **Research applied:** parent reviewed 12 popular portfolio repos
  (developerFolio, masterPortfolio, developer-portfolio, magicui portfolio,
  react-resume-template, codebucks27, aulianza.id, nuro.dev,
  playground-macos, HamishMW, portfolio-ideas, cv-santiago) and a second
  pass covered 15 editorial/student portfolios. Adopted: content separated
  in `src/data/content.js`, component-per-section, CSS-variable theming,
  `public/` SEO files, `.editorconfig`/`.prettierrc`, README with setup +
  content-editing guide + deployment gate, dependency-free smoke check.
  Avoided: template-identical layouts, 3D/macOS gimmicks, AI chat widgets,
  heavy animation libraries, skill bars, fake stats. No `.env.example` —
  there are no environment variables to document.
- **Navigation:** real anchor links (`#about`, `#skills`, …) so sections
  can be deep-linked — replacing the old button-only navigation. Desktop
  shows About/Skills/Services/Projects/Journey/Contact + Resume + circular
  theme switch; mobile uses an accessible disclosure menu (Escape closes,
  focus returns to the button). "Explore" is the hero/top anchor and
  appears in the mobile menu and footer.
- **Theme:** circular sun/moon switch, `aria-pressed`, persisted in
  `localStorage` (`codewithsyed786-theme`); first visits start dark (the
  signature look), saved choice wins after that; inline init script in
  `index.html` prevents a flash of the wrong theme.
- **JARVIS:** removed entirely — no floating launcher, dialog, voice UI or
  related code exists in this source. JARVIS appears only as a labelled
  concept in Projects.
- **Contact:** no form, because no form backend/email service is
  configured. The section says so plainly and links to email (with a
  prefilled subject), WhatsApp and social profiles.
- **Resume:** the Resume section is complete on its own (profile,
  education, experience, skills with honest levels, languages, interests)
  and prints/saves to PDF via `window.print()` and a print stylesheet.
  It also links to `/resume.html` (the previous standalone page) — see the
  unknown below.
- **Assets:** the old `Assets/` SVG logos and root `resume.html` are not
  referenced, because Vite only serves `public/` plus bundled files; skills
  are presented typographically instead of as a logo marquee. The portrait
  is the current GitHub avatar (`u/284961348`), with width/height set.
- **SEO:** title/description/canonical/OG/Twitter/JSON-LD in `index.html`
  pointing at the official domain with corrected `sameAs` links and avatar;
  `public/robots.txt` and `public/sitemap.xml` added (both 404'd before).
  Final SEO/polish pass (owner request) verified: one `h1`, logical
  h2→h3→h4 order, semantic landmarks (header/nav/main/section/article/
  footer, labelled sections), descriptive link text (no "click here"),
  `og:image:alt` + `twitter:image:alt`, `og:locale`, theme-color for both
  schemes, favicon, `public/site.webmanifest` (name CodeWithSyed786,
  standalone, theme/background matching the light tokens, favicon icon)
  linked from `index.html`, JSON-LD parses as valid JSON. Images:
  portrait has descriptive alt + width/height + eager/async decoding;
  hero slideshow photos are decorative (`alt=""`, aria-hidden) with a
  visually-hidden description of the visual, first frame
  eager/`fetchPriority="high"`, rest lazy, `srcSet` 800w/1600w;
  preconnect to `images.unsplash.com` and `avatars.githubusercontent.com`.
  Colour/text consistency: every colour in `styles.css` comes from the
  token blocks (light, dark, print) — no stray hard-coded colours;
  contrast measured: muted text 6.13:1 (light) / 9.27:1 (dark), body
  ink ~17–18:1, accent 5.17:1 / 7.36:1 — all pass WCAG AA.
- **Accessibility/motion:** skip link, landmarks, single `h1`, logical
  headings, visible focus, 44px+ touch targets, contrast-checked tokens in
  both themes, subtle IntersectionObserver reveals and smooth scrolling —
  all disabled under `prefers-reduced-motion`.
- **Content honesty:** skill levels are "Building with / Learning /
  Exploring" (no percentage bars); services label mobile and WhatsApp AI
  work as developing offerings; journey uses phase labels instead of
  unverified dates; no statistics, testimonials or achievements.

## Unknowns / needs owner confirmation

1. **Canonical domain.** This rebuild uses
   `https://codewithsyed786-official.vercel.app` (the live URL in the
   brief). The old bundle's canonical/README pointed to
   `https://code-with-syed.vercel.app/`. Confirm which domain is canonical
   and redirect the other; update `index.html`, `robots.txt` and
   `sitemap.xml` together if it changes.
2. **Project links/statuses.** ARVIONEX (in development), Hospital Connect
   (academic concept) and JARVIS (concept) have no verified links, features
   or tech lists, so none are shown. Eman AI and AstraFlow AI also have no
   verified public links yet ("Public link not available yet"). Dr. Kinza
   Saleem links to `https://dr-kinza-portfolio.web.app` from the resume —
   re-verify it still works and is his to link. Add links in
   `src/data/content.js` only after checking them.
3. **Contact backend.** If a form is wanted later, choose a service
   (e.g. a form endpoint or serverless function), configure spam
   protection, and test a real submission before claiming it works. Until
   then, email/WhatsApp links are the working routes.
4. **`resume.html` serving.** The old root `resume.html` is not part of the
   Vite `dist/` output, so on a Vite deployment `/resume.html` will fall
   through the SPA rewrite to the homepage unless the file is moved into
   `public/` (a deliberate, reviewed copy) or a redirect to `/#resume` is
   added. The Resume section's "Previous resume page" link assumes the old
   file may still be served during transition; remove or fix that link
   once the decision is made. The original file remains untouched in the
   repository either way.
5. **Old bundle cleanup.** Mirrored artifacts in the repo
   (`code-with-syed.vercel.app/`, `vercel.live/`, mirrored fonts/avatar)
   are untouched by this rebuild. Removing them is a separate, approved
   change after the rebuild is live — they are the rollback safety net
   until then.
6. **Preview QA still required.** Before merge: visual check of the Vercel
   preview at small Android, common mobile, tablet and desktop widths in
   both themes; keyboard-only pass; Lighthouse/Core Web Vitals measured on
   the preview (no performance numbers are claimed in this rebuild);
   link check for every external URL.

## How to verify locally

```bash
npm install
npm run build     # Vite production build
npm run smoke     # check dist/ title, meta, manifest, assets
npm run preview   # serve dist/ and click through every section/theme
```

## PRD redesign (2026-12-19, later the same day)

Implemented the owner's master PRD + two design references in this
rebuild only (nothing pushed/merged/deployed; pre-redesign source backed
up outside the repo folder):

- **Design:** premium dark only — exact PRD palette (`#070B14`,
  `#0B1220`, `#101A2C`, `#111C30`, `#F5F7FC`, `#AAB5C8`, `#1677FF`,
  `#258BFF`, `#24334C`, `#142B4B`), white type, electric blue used
  strategically, compact sections, real workspace photography, subtle
  reveals, reduced-motion respected. Light theme + toggle and the tech
  marquee were removed as they broke the identity.
- **Hero (reference 1):** "Hi, I'm Syed Eman", Software Developer pill,
  websites/apps/WhatsApp AI agents framing, View My Projects + Contact
  Me, honest tech row (React/JavaScript/HTML/CSS/Tailwind/GitHub — NOT
  the references' Next.js/Node/Python), his GitHub-avatar portrait
  (verified loading) in an asymmetric blue-edged frame, handwritten
  "Code With Syed786" caption below the frame (never over the face),
  five-photo workspace slideshow behind a dark veil.
- **Projects:** featured row Eman AI / Quespry / PromptForge (owner
  confirmed Quespry + PromptForge are his real projects; no verified
  links, so none shown), then More work (AstraFlow AI concept, Dr. Kinza
  Saleem client portfolio with its verified link), then concepts
  (ARVIONEX, Hospital Connect, JARVIS). Cover management is real:
  per-project upload/replace/remove with preview, JPG/PNG/WebP + 8 MB
  validation, canvas centre-crop to 16:10 + resize/compress, persisted
  in IndexedDB (localStorage fallback) and labelled browser-only in the
  UI; permanent covers via `image:` in content.js + `public/projects/`;
  designed browser-frame placeholder when no cover exists.
- **Skills:** authentic Devicon/Simple Icons logos on dark tiles grouped
  by purpose, honest level labels kept. (OpenAI's logo was removed from
  Simple Icons, so the AI-tools tile uses the Gemini logo.)
- **Contact:** split layout (existing email, WhatsApp, Location:
  Pakistan, socials) + a working form that validates and opens WhatsApp
  or the email app with the message prefilled, with a success note
  explaining the visitor presses send there. No fake silent submit.
- **Also:** About two-column with portrait + workspace accent and
  checklist, Services with icons + honest status, Journey vertical
  timeline + workspace photo, closing "Thanks for visiting!" CTA over a
  workspace photo, premium footer with photo/logo credits. Reference
  details that are not his (different email, invented links) were not
  adopted.
- **QA:** `npm run build` + `npm run smoke` pass (smoke extended with
  redesign checks). Headless-Chrome QA (desktop 1440 + mobile 390,
  screenshots in `../qa-prd/`): 21/21 checks — no console errors, no
  horizontal overflow, caption clear of the portrait, cover
  upload/preview/save/persist-after-reload/remove, invalid-file
  rejection, form validation + WhatsApp compose, mobile menu.
