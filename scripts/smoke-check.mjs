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
  for (const label of ["Website development packages", "PKR 7,999", "Bundle: Dukaan Launch", "Start with Business", "10 advertisement reels", "15 advertisement reels", "20 advertisement reels", "How to pay"]) {
    check(`pricing shipped: ${label}`, bundle.includes(label));
  }
  check("chatbot widget shipped", bundle.includes("Emanflow Digital assistant"));
  check("chatbot calls /api/chat", bundle.includes("/api/chat"));
  check("no API key in browser bundle", !/gsk_[A-Za-z0-9]|nvapi-[A-Za-z0-9]/.test(bundle));
}

// Chatbot serverless function: exists, reads key from env only, has fallback.
const chatApi = existsSync(join(root, "api", "chat.js"))
  ? readFileSync(join(root, "api", "chat.js"), "utf8")
  : "";
check("api/chat.js exists", chatApi.length > 0);
check("chat api reads GROQ_API_KEY from env", chatApi.includes("process.env.GROQ_API_KEY"));
check("chat api has built-in fallback answers", chatApi.includes("fallbackAnswer"));
check("chat api has rate limiting", chatApi.includes("rateLimited"));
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
