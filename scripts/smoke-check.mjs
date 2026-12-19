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
  check("page title present", /<title>[^<]*Syed Eman Ali Shah[^<]*<\/title>/.test(html));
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
// cover manager + closing CTA shipped, premium-dark palette, and none of
// the reference-image details that are NOT his (different email etc.).
const assetsDir = join(root, "dist", "assets");
if (existsSync(assetsDir)) {
  const bundle = readdirSync(assetsDir)
    .filter((file) => /\.(js|css)$/.test(file))
    .map((file) => readFileSync(join(assetsDir, file), "utf8"))
    .join("\n");
  for (const label of ["Eman AI", "Weather App", "Dr. Kinza Saleem", "Manage covers", "Thanks for visiting"]) {
    check(`bundle contains "${label}"`, bundle.includes(label));
  }
  check("premium dark palette shipped", bundle.includes("#070b14") && bundle.includes("#1677ff"));
  check("no reference-image email", !bundle.includes("syedemanali550"));
  check("no light-theme toggle", !bundle.includes("Switch to light theme"));
}

for (const file of ["robots.txt", "sitemap.xml", "favicon.svg", "site.webmanifest"]) {
  check(`dist/${file} copied from public/`, existsSync(join(root, "dist", file)));
}

if (failures.length > 0) {
  console.error(`\nSmoke check failed: ${failures.length} problem(s).`);
  process.exit(1);
}
console.log("\nSmoke check passed.");
