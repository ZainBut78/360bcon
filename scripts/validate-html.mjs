import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");

const errors = [];
const warnings = [];

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x2F;/g, "/")
    .trim();
}

function routeFromFile(file) {
  const rel = path.relative(outDir, file).replace(/\\/g, "/");
  if (rel === "index.html") return "/";
  return `/${rel.replace(/index\.html$/, "")}`;
}

function walk(dir) {
  const entries = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) entries.push(...walk(full));
    else entries.push(full);
  }
  return entries;
}

function getMeta(html, attr, value) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const attrMatch = tag.match(new RegExp(`${attr}=["']([^"']+)["']`, "i"));
    if (attrMatch && attrMatch[1].toLowerCase() === value.toLowerCase()) {
      const content = tag.match(/content=["']([^"']*)["']/i);
      return content ? decode(content[1]) : "";
    }
  }
  return null;
}

function getLink(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  for (const tag of tags) {
    const relMatch = tag.match(/rel=["']([^"']+)["']/i);
    if (relMatch && relMatch[1].toLowerCase() === rel.toLowerCase()) {
      const href = tag.match(/href=["']([^"']*)["']/i);
      return href ? decode(href[1]) : "";
    }
  }
  return null;
}

function slugsFrom(file, key = "slug") {
  const source = read(path.join(root, file));
  return [...source.matchAll(new RegExp(`${key}:\\s*"([a-z0-9-]+)"`, "g"))].map(
    (match) => match[1],
  );
}

if (!fs.existsSync(outDir)) {
  console.error("out/ does not exist. Run `npm run build` first.");
  process.exit(1);
}

const files = walk(outDir);
const htmlFiles = files.filter((file) => file.endsWith("index.html"));
const notFoundFile = path.join(outDir, "404.html");

const NOT_FOUND_ROUTES = new Set(["/404/", "/_not-found/", "/404.html"]);

const serviceSlugs = slugsFrom("src/data/services.ts");
const industrySlugs = slugsFrom("src/data/industries.ts");
const locationSlugs = slugsFrom("src/data/locations.ts");
const postSlugs = fs
  .readdirSync(path.join(root, "content", "blog"))
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => file.replace(/\.mdx$/, ""));

const staticRoutes = [
  "/",
  "/about/",
  "/services/",
  "/industries/",
  "/locations/",
  "/pricing/",
  "/portfolio/",
  "/blog/",
  "/contact/",
  "/careers/",
  "/faq/",
  "/privacy-policy/",
  "/terms/",
  "/cookie-policy/",
  "/thank-you/",
];

const expectedRoutes = new Set([
  ...staticRoutes,
  ...serviceSlugs.map((slug) => `/services/${slug}/`),
  ...industrySlugs.map((slug) => `/industries/${slug}/`),
  ...locationSlugs.map((slug) => `/locations/${slug}/`),
  ...postSlugs.map((slug) => `/blog/${slug}/`),
]);

// ---------------------------------------------------------------- route files
const presentRoutes = new Set(
  htmlFiles.map(routeFromFile).filter((route) => !NOT_FOUND_ROUTES.has(route)),
);

for (const route of expectedRoutes) {
  if (!presentRoutes.has(route)) fail(`Missing page: ${route}`);
}
for (const route of presentRoutes) {
  if (!expectedRoutes.has(route)) warn(`Unexpected exported page: ${route}`);
}
if (!fs.existsSync(notFoundFile)) fail("Missing 404.html");

// ---------------------------------------------------------------- page checks
const pages = htmlFiles
  .map((file) => ({ route: routeFromFile(file), html: read(file) }))
  .filter(({ route }) => !NOT_FOUND_ROUTES.has(route));

// ------------------------------------------------------------ 404 page checks
const notFoundCandidates = [
  notFoundFile,
  path.join(outDir, "404", "index.html"),
  path.join(outDir, "_not-found", "index.html"),
];
const notFoundHtmlFile = notFoundCandidates.find((file) => fs.existsSync(file));
if (!notFoundHtmlFile) {
  fail("Missing 404 page");
} else {
  const notFoundHtml = read(notFoundHtmlFile);
  const robots = getMeta(notFoundHtml, "name", "robots") ?? "";
  if (!/noindex/i.test(robots)) fail("404 page must be noindex");
  if ((notFoundHtml.match(/<h1\b/gi) ?? []).length !== 1) {
    fail("404 page must contain exactly one <h1>");
  }
}

const titles = new Map();
const descriptions = new Map();
const canonicalSet = new Map();

for (const { route, html } of pages) {
  const label = route;

  const titleTag = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleTag ? decode(titleTag[1]) : "";
  if (!title) fail(`${label}: missing <title>`);
  else if (title.length > 75) warn(`${label}: title is ${title.length} characters`);

  const description = getMeta(html, "name", "description");
  if (description === null) fail(`${label}: missing meta description`);
  else if (!description) fail(`${label}: empty meta description`);
  else if (description.length < 70) warn(`${label}: description is only ${description.length} characters`);
  else if (description.length > 175) warn(`${label}: description is ${description.length} characters`);

  const canonical = getLink(html, "canonical");
  if (canonical === null) fail(`${label}: missing canonical`);
  else {
    const expectedCanonical =
      route === "/404.html"
        ? null
        : `https://360bcon.com${route === "/" ? "/" : route}`;
    if (expectedCanonical && canonical !== expectedCanonical) {
      fail(`${label}: canonical is ${canonical}, expected ${expectedCanonical}`);
    }
    if (canonicalSet.has(canonical) && canonicalSet.get(canonical) !== route) {
      fail(`${label}: duplicate canonical also used by ${canonicalSet.get(canonical)}`);
    }
    canonicalSet.set(canonical, route);
  }

  if (title) {
    if (titles.has(title) && titles.get(title) !== route) {
      fail(`${label}: duplicate title, also used by ${titles.get(title)}`);
    }
    titles.set(title, route);
  }
  if (description) {
    if (descriptions.has(description) && descriptions.get(description) !== route) {
      fail(`${label}: duplicate meta description, also used by ${descriptions.get(description)}`);
    }
    descriptions.set(description, route);
  }

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) fail(`${label}: expected exactly one <h1>, found ${h1Count}`);

  if (!getMeta(html, "property", "og:title")) fail(`${label}: missing og:title`);
  if (!getMeta(html, "property", "og:description")) fail(`${label}: missing og:description`);
  if (!getMeta(html, "property", "og:image")) fail(`${label}: missing og:image`);
  if (!getMeta(html, "name", "twitter:card")) fail(`${label}: missing twitter:card`);

  const robots = getMeta(html, "name", "robots") ?? "";
  if (route === "/thank-you/") {
    if (!/noindex/i.test(robots)) fail(`${label}: thank-you page must be noindex`);
  } else if (route !== "/404.html" && /noindex/i.test(robots)) {
    fail(`${label}: unexpectedly noindex`);
  }

  const ldBlocks = [
    ...html.matchAll(
      /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ),
  ];
  if (ldBlocks.length === 0) fail(`${label}: no JSON-LD found`);
  ldBlocks.forEach((block, index) => {
    try {
      const parsed = JSON.parse(block[1]);
      if (!parsed["@context"] && !parsed["@graph"]) {
        warn(`${label}: JSON-LD block ${index + 1} has no @context`);
      }
    } catch (error) {
      fail(`${label}: JSON-LD block ${index + 1} does not parse — ${error.message}`);
    }
  });

  if (html.includes("GTM-XXXXXXX") || html.includes("G-XXXXXXX")) {
    fail(`${label}: placeholder analytics ID appears in output`);
  }
  if (/lorem ipsum/i.test(html)) fail(`${label}: contains lorem ipsum placeholder text`);
}

// ------------------------------------------------------------ links and media
const fileForUrl = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  const target = path.join(outDir, clean);
  if (clean.endsWith("/")) return path.join(target, "index.html");
  if (path.extname(clean)) return target;
  return path.join(target, "index.html");
};

for (const { route, html } of pages) {
  const hrefs = [...html.matchAll(/<a\b[^>]*href=["']([^"']+)["']/gi)].map((m) => m[1]);
  for (const href of hrefs) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const target = fileForUrl(href);
    if (!fs.existsSync(target)) fail(`${route}: broken internal link -> ${href}`);
  }

  const srcs = [...html.matchAll(/<(?:img|source|script)\b[^>]*\bsrc=["']([^"']+)["']/gi)].map(
    (m) => m[1],
  );
  for (const src of srcs) {
    if (!src.startsWith("/") || src.startsWith("//")) continue;
    const target = fileForUrl(src);
    if (!fs.existsSync(target)) fail(`${route}: missing asset -> ${src}`);
  }

  const cssHrefs = [...html.matchAll(/<link\b[^>]*href=["']([^"']+\.css[^"']*)["']/gi)].map(
    (m) => m[1],
  );
  for (const href of cssHrefs) {
    if (!href.startsWith("/")) continue;
    if (!fs.existsSync(fileForUrl(href))) fail(`${route}: missing CSS -> ${href}`);
  }
}

// ---------------------------------------------------------------- sitemap etc
const sitemapFile = path.join(outDir, "sitemap.xml");
if (!fs.existsSync(sitemapFile)) {
  fail("Missing sitemap.xml");
} else {
  const sitemap = read(sitemapFile);
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expectedSitemap = [...expectedRoutes]
    .filter((route) => route !== "/thank-you/")
    .map((route) => `https://360bcon.com${route}`);

  for (const url of expectedSitemap) {
    if (!locs.includes(url)) fail(`sitemap.xml is missing ${url}`);
  }
  for (const url of locs) {
    if (!expectedSitemap.includes(url) && url !== "https://360bcon.com/") {
      warn(`sitemap.xml contains unexpected URL: ${url}`);
    }
  }
  if (locs.length !== expectedSitemap.length) {
    warn(`sitemap.xml has ${locs.length} URLs, expected ${expectedSitemap.length}`);
  }
}

const robotsFile = path.join(outDir, "robots.txt");
if (!fs.existsSync(robotsFile)) fail("Missing robots.txt");
else if (!/Sitemap:\s*https:\/\/360bcon\.com\/sitemap\.xml/i.test(read(robotsFile))) {
  fail("robots.txt does not reference the sitemap");
}

for (const required of [
  "llms.txt",
  "llms-full.txt",
  "site.webmanifest",
  ".htaccess",
  "api/contact.php",
  "favicon.svg",
  "og/default.png",
  "og/home.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "brand/logo-512.png",
]) {
  if (!fs.existsSync(path.join(outDir, required))) fail(`Missing public asset: ${required}`);
}

// -------------------------------------------------------------- blog word count
for (const slug of postSlugs) {
  const source = read(path.join(root, "content", "blog", `${slug}.mdx`));
  const body = source.replace(/^---[\s\S]*?---/, "");
  const words = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;
  if (words < 1000) fail(`Blog post ${slug} has only ${words} words (minimum 1000)`);
}

// -------------------------------------------------------------------- report
console.log(`\nValidated ${pages.length} HTML files, ${serviceSlugs.length} services, ${industrySlugs.length} industries, ${locationSlugs.length} locations, ${postSlugs.length} posts.\n`);

if (warnings.length) {
  console.log(`Warnings (${warnings.length}):`);
  for (const message of warnings) console.log(`  - ${message}`);
  console.log("");
}

if (errors.length) {
  console.error(`Errors (${errors.length}):`);
  for (const message of errors) console.error(`  - ${message}`);
  console.error("");
  process.exit(1);
}

console.log("All checks passed.");
