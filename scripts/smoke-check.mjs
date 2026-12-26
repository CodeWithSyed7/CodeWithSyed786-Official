/**
 * Minimal smoke check for the production build — no extra dependencies.
 * Run after `npm run build`:  npm run smoke
 * Fails loudly if the built page is missing its title, meta description,
 * canonical URL, root element, or bundled assets.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const distIndex = join(root, "dist", "index.html");

const failures = [];
const check = (label, ok) => {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (!ok) failures.push(label);
};

check("dist/index.html exists (run npm run build first)", existsSync(distIndex));

if (existsSync(distIndex)) {
  const html = readFileSync(distIndex, "utf8");
  check("page title present", /<title>[^<]*Emanflow Digital[^<]*<\/title>/.test(html));
  check("meta description present", html.includes('name="description"'));
  check(
    "canonical points at the official domain",
    html.includes('rel="canonical" href="https://codewithsyed786-official.vercel.app/"'),
  );
  check("root element present", html.includes('id="root"'));
  check("bundled JS referenced", /assets\/[^"]+\.js/.test(html));
  check("bundled CSS referenced", /assets\/[^"]+\.css/.test(html));
  check("no floating assistant markup", !/jarvis/i.test(html));
  check("web manifest linked", html.includes('rel="manifest" href="/site.webmanifest"'));
  check("og:image:alt present", html.includes('property="og:image:alt"'));
}

// Redesign checks against the bundled JS/CSS: featured projects present,
// cover manager + closing CTA shipped, white-and-black palette, and none of
// the reference-image details that are NOT his (different email etc.).
const assetsDir = join(root, "dist", "assets");
if (existsSync(assetsDir)) {
  const bundle = readdirSync(assetsDir)
    .filter((file) => /\.(js|css)$/.test(file))
    .map((file) => readFileSync(join(assetsDir, file), "utf8"))
    .join("\n");
  for (const label of ["Eman AI", "Weather App", "Dr. Kinza Saleem", "Manage covers", "Have a project in mind?", "Privacy Policy", "Discuss a Project"]) {
    check(`bundle contains "${label}"`, bundle.includes(label));
  }
  check("PRD palette shipped", bundle.includes("#2457d6") && bundle.includes("#fafaf8"));
  check("no reference-image email", !bundle.includes("syedemanali550"));
  check("no light-theme toggle", !bundle.includes("Switch to light theme"));
  for (const label of ["Website development packages", "PKR 7,999", "Up to 3 pages", "Up to 8 pages", "Start with Business", "4 designed posts monthly", "8 designed posts monthly", "12 designed posts monthly", "How to pay"]) {
    check(`pricing shipped: ${label}`, bundle.includes(label));
  }
  check("whatsapp float button shipped", bundle.includes("whatsapp-float"));
  check("coming soon services shipped", bundle.includes("Coming soon"));
  check("no database price in bundle", !bundle.includes("Database for Business PKR"));
  check("no online store price in bundle", !bundle.includes("Online store starts from"));
  check("no whatsapp agent service in bundle", !bundle.includes("WhatsApp AI agent packages"));
  check("no API key in browser bundle", !/gsk_[A-Za-z0-9]|nvapi-[A-Za-z0-9]/.test(bundle));
}

// Floating WhatsApp button: prefilled text must stay exactly "WEBSITE".
const chatWidget = existsSync(join(root, "src", "components", "ChatWidget.jsx"))
  ? readFileSync(join(root, "src", "components", "ChatWidget.jsx"), "utf8")
  : "";
check(
  "floating whatsapp prefill is exactly WEBSITE",
  chatWidget.includes('encodeURIComponent("WEBSITE")'),
);
check(
  "floating whatsapp uses the real WhatsApp SVG icon",
  chatWidget.includes('<SocialIcon label="WhatsApp"'),
);
const whatsappCss = existsSync(join(root, "src", "components", "whatsapp-float.css"))
  ? readFileSync(join(root, "src", "components", "whatsapp-float.css"), "utf8")
  : "";
check("whatsapp float sits right-middle, not bottom", whatsappCss.includes("top: 50%") && whatsappCss.includes("bottom: auto"));
check("whatsapp float respects reduced motion", whatsappCss.includes("prefers-reduced-motion"));


// Portfolio fix (2026-12-26): footer icons never blank, flat look, mobile.
const iconsJsx = existsSync(join(root, "src", "components", "icons.jsx"))
  ? readFileSync(join(root, "src", "components", "icons.jsx"), "utf8")
  : "";
check("TikTok footer icon drawn (not blank)", iconsJsx.includes('label === "TikTok"'));
check("Threads footer icon drawn (not blank)", iconsJsx.includes('label === "Threads"'));
check("social icon never returns blank null", !iconsJsx.includes("if (!path) return null"));
const fixCss = existsSync(join(root, "src", "portfolio-fix.css"))
  ? readFileSync(join(root, "src", "portfolio-fix.css"), "utf8")
  : "";
check("portfolio flat look shipped (no gradient headline)", fixCss.includes(".hero-ref-blue") && fixCss.includes("background: none"));
check("mobile portrait/text fix shipped", fixCss.includes("@media (max-width: 47.99rem)") && fixCss.includes(".hero-founder-card"));
check("whatsapp float solid colour (no gradient)", whatsappCss.includes("background: #128c4b"));

// Retired chatbot endpoint: exists only to answer old cached pages.
const chatApi = existsSync(join(root, "api", "chat.js"))
  ? readFileSync(join(root, "api", "chat.js"), "utf8")
  : "";
check("api/chat.js exists", chatApi.length > 0);
check("chat api is retired (410 moved to WhatsApp)", chatApi.includes("410") && chatApi.includes("WhatsApp"));
check("no hard-coded key in chat api", !/gsk_[A-Za-z0-9]|nvapi-[A-Za-z0-9]/.test(chatApi));
const vercelJson = readFileSync(join(root, "vercel.json"), "utf8");
check("vercel rewrite only serves app shell at /", vercelJson.includes('"source": "/"'));

for (const file of ["robots.txt", "sitemap.xml", "llms.txt", "favicon.svg", "site.webmanifest"]) {
  check(`dist/${file} copied from public/`, existsSync(join(root, "dist", file)));
}

// SEO file contents: existence alone is not enough — a stale domain or a
// broken manifest would silently hurt search/AI discovery.
const readDist = (file) => {
  const path = join(root, "dist", file);
  return existsSync(path) ? readFileSync(path, "utf8") : "";
};
check(
  "robots.txt points at the official sitemap",
  readDist("robots.txt").includes(
    "Sitemap: https://codewithsyed786-official.vercel.app/sitemap.xml",
  ),
);
const sitemap = readDist("sitemap.xml");
check("sitemap lists the home page", sitemap.includes("<loc>https://codewithsyed786-official.vercel.app/</loc>"));
check("sitemap lists the weather app", sitemap.includes("<loc>https://codewithsyed786-official.vercel.app/weather/</loc>"));
check("llms.txt names Emanflow Digital", readDist("llms.txt").includes("Emanflow Digital"));
let manifest = null;
try {
  manifest = JSON.parse(readDist("site.webmanifest"));
} catch {
  manifest = null;
}
check("site.webmanifest is valid JSON with a name", Boolean(manifest?.name));

if (failures.length > 0) {
  console.error(`\nSmoke check failed: ${failures.length} problem(s).`);
  process.exit(1);
}
console.log("\nSmoke check passed.");
