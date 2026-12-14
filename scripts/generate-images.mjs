import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const dirs = [
  "public/og",
  "public/icons",
  "public/brand",
  "public/images/blog",
  "public/images/portfolio",
];
dirs.forEach((dir) => fs.mkdirSync(path.join(root, dir), { recursive: true }));

const navy = "#0E2748";
const navyDeep = "#081A33";
const navySoft = "#153257";
const gold = "#AD8959";
const goldSoft = "#C8AD86";
const cream = "#FAF7F0";

const esc = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function ogSvg({ kicker, lines, footer = "Your Business. Our Solutions. One Vision." }) {
  const startY = lines.length >= 3 ? 300 : 330;
  const lineHeight = 76;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${navy}"/>
        <stop offset="1" stop-color="${navyDeep}"/>
      </linearGradient>
      <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
        <path d="M80 0H0V80" fill="none" stroke="${gold}" stroke-opacity="0.07" stroke-width="1"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="url(#bg)"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <circle cx="1040" cy="300" r="250" fill="none" stroke="${gold}" stroke-opacity="0.25" stroke-width="1.2"/>
    <circle cx="1040" cy="300" r="300" fill="none" stroke="${gold}" stroke-opacity="0.16" stroke-width="1.2" stroke-dasharray="3 12"/>
    <ellipse cx="1040" cy="300" rx="250" ry="96" fill="none" stroke="${goldSoft}" stroke-opacity="0.24" stroke-width="1.2" transform="rotate(-28 1040 300)"/>
    <ellipse cx="1040" cy="300" rx="250" ry="96" fill="none" stroke="${gold}" stroke-opacity="0.2" stroke-width="1.2" transform="rotate(28 1040 300)"/>
    <circle cx="1040" cy="300" r="7" fill="${gold}" fill-opacity="0.45"/>
    <g transform="translate(90 78)">
      <circle cx="26" cy="26" r="26" fill="${cream}"/>
      <ellipse cx="26" cy="26" rx="18" ry="7.5" fill="none" stroke="${gold}" stroke-width="1.3" transform="rotate(-30 26 26)"/>
      <ellipse cx="26" cy="26" rx="18" ry="7.5" fill="none" stroke="${gold}" stroke-width="1.3" transform="rotate(30 26 26)" opacity="0.6"/>
      <text x="26" y="31" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="${navy}">360</text>
      <text x="68" y="22" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="2.6" fill="${cream}">360 BUSINESS</text>
      <text x="68" y="42" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="2.6" fill="${cream}">CONSULTANTS</text>
    </g>
    <text x="90" y="228" font-family="Arial, Helvetica, sans-serif" font-size="13" letter-spacing="3.4" fill="${goldSoft}">${esc(kicker.toUpperCase())}</text>
    <rect x="90" y="244" width="54" height="2" fill="${gold}"/>
    ${lines
      .map(
        (line, index) =>
          `<text x="88" y="${startY + index * lineHeight}" font-family="Georgia, 'Times New Roman', serif" font-size="64" letter-spacing="-1.8" fill="${cream}">${esc(line)}</text>`,
      )
      .join("\n")}
    <line x1="90" y1="528" x2="1110" y2="528" stroke="${cream}" stroke-opacity="0.14"/>
    <text x="90" y="566" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="0.6" fill="${cream}" fill-opacity="0.62">${esc(footer)}</text>
    <text x="1110" y="566" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="17" letter-spacing="1.4" fill="${goldSoft}">360BCON.COM</text>
  </svg>`;
}

const ogImages = [
  { file: "default.png", kicker: "360 Business Consultants", lines: ["Your Business.", "Our Solutions.", "One Vision."] },
  { file: "home.png", kicker: "Websites · AI · Digital growth", lines: ["Websites, AI &", "Digital Growth", "for Businesses"] },
  { file: "services.png", kicker: "Services", lines: ["Design, technology", "and growth —", "connected."] },
  { file: "industries.png", kicker: "Industries", lines: ["Digital systems", "built around", "your industry."] },
  { file: "locations.png", kicker: "Locations · PK · UK · UAE", lines: ["A digital partner", "for businesses", "across Pakistan."] },
  { file: "about.png", kicker: "About us", lines: ["A complete view.", "One accountable", "team."] },
  { file: "pricing.png", kicker: "Pricing", lines: ["Clear starting", "points. Honest", "scoping."] },
  { file: "portfolio.png", kicker: "Portfolio", lines: ["Work we can", "show and verify."] },
  { file: "blog.png", kicker: "Insights", lines: ["Practical thinking", "on websites, AI", "and growth."] },
  { file: "contact.png", kicker: "Talk to our team", lines: ["Let's talk about", "what you want", "to build."] },
  { file: "careers.png", kicker: "Careers", lines: ["Do work that", "matters, with", "people who care."] },
  { file: "faq.png", kicker: "Questions", lines: ["Straight answers", "before you", "commit."] },
];

for (const item of ogImages) {
  await sharp(Buffer.from(ogSvg(item))).png({ quality: 90 }).toFile(
    path.join(root, "public/og", item.file),
  );
}

const blogCovers = [
  {
    file: "website-cost-pakistan.webp",
    label: "WEBSITES",
    variant: 0,
  },
  {
    file: "ai-chatbots-pakistan.webp",
    label: "AI & AUTOMATION",
    variant: 1,
  },
  {
    file: "local-seo-islamabad-lahore.webp",
    label: "SEO",
    variant: 2,
  },
  {
    file: "google-ads-vs-seo.webp",
    label: "GROWTH",
    variant: 3,
  },
  {
    file: "restaurant-online-ordering.webp",
    label: "RESTAURANTS",
    variant: 4,
  },
];

function coverSvg({ label, variant }) {
  const shapes = [
    `<circle cx="960" cy="170" r="230" fill="${gold}" fill-opacity="0.28"/>
     <circle cx="960" cy="170" r="150" fill="none" stroke="${goldSoft}" stroke-width="1.5" stroke-opacity="0.7"/>
     <circle cx="960" cy="170" r="205" fill="none" stroke="${goldSoft}" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="2 10"/>`,
    `<rect x="780" y="70" width="330" height="330" rx="40" fill="${gold}" fill-opacity="0.22" transform="rotate(18 945 235)"/>
     <rect x="840" y="130" width="210" height="210" rx="24" fill="none" stroke="${goldSoft}" stroke-opacity="0.6" transform="rotate(-12 945 235)"/>
     <ellipse cx="945" cy="235" rx="230" ry="90" fill="none" stroke="${goldSoft}" stroke-opacity="0.35"/>`,
    `<path d="M720 420 C840 240 960 200 1120 80" stroke="${gold}" stroke-width="80" stroke-opacity="0.22" fill="none"/>
     <path d="M760 470 C900 300 1010 240 1160 130" stroke="${goldSoft}" stroke-width="1.5" stroke-opacity="0.5" fill="none"/>
     <circle cx="1010" cy="190" r="90" fill="${cream}" fill-opacity="0.06"/>`,
    `<circle cx="900" cy="250" r="200" fill="none" stroke="${gold}" stroke-width="1.5" stroke-opacity="0.5"/>
     <circle cx="1040" cy="160" r="130" fill="${gold}" fill-opacity="0.18"/>
     <circle cx="810" cy="360" r="90" fill="${goldSoft}" fill-opacity="0.14"/>
     <line x1="700" y1="500" x2="1150" y2="50" stroke="${goldSoft}" stroke-opacity="0.3"/>`,
    `<rect x="760" y="80" width="150" height="380" rx="75" fill="${gold}" fill-opacity="0.2"/>
     <rect x="950" y="140" width="150" height="320" rx="75" fill="${goldSoft}" fill-opacity="0.1"/>
     <circle cx="835" cy="270" r="40" fill="${cream}" fill-opacity="0.08"/>
     <circle cx="1025" cy="300" r="24" fill="${gold}" fill-opacity="0.35"/>`,
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${navy}"/>
        <stop offset="0.6" stop-color="${navySoft}"/>
        <stop offset="1" stop-color="${navyDeep}"/>
      </linearGradient>
      <pattern id="grid" width="70" height="70" patternUnits="userSpaceOnUse">
        <path d="M70 0H0V70" fill="none" stroke="${gold}" stroke-opacity="0.06"/>
      </pattern>
    </defs>
    <rect width="1200" height="750" fill="url(#bg)"/>
    <rect width="1200" height="750" fill="url(#grid)"/>
    ${shapes[variant]}
    <g transform="translate(80 84)">
      <circle cx="24" cy="24" r="24" fill="${cream}"/>
      <text x="24" y="29" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="700" fill="${navy}">360</text>
      <text x="64" y="20" font-family="Arial, sans-serif" font-size="12" font-weight="700" letter-spacing="2.4" fill="${cream}">360 BUSINESS CONSULTANTS</text>
      <text x="64" y="40" font-family="Arial, sans-serif" font-size="11" letter-spacing="1.8" fill="${goldSoft}">${esc(label)}</text>
    </g>
    <text x="80" y="640" font-family="Georgia, 'Times New Roman', serif" font-size="42" letter-spacing="-1" fill="${cream}" fill-opacity="0.9">Insights from 360BC</text>
    <text x="80" y="684" font-family="Arial, sans-serif" font-size="15" letter-spacing="1.6" fill="${cream}" fill-opacity="0.45">360BCON.COM / BLOG</text>
  </svg>`;
}

for (const cover of blogCovers) {
  await sharp(Buffer.from(coverSvg(cover)))
    .webp({ quality: 86 })
    .toFile(path.join(root, "public/images/blog", cover.file));
}

const portraitCover = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <rect width="1200" height="750" fill="${navy}"/>
  <circle cx="600" cy="375" r="250" fill="none" stroke="${gold}" stroke-opacity="0.4"/>
  <circle cx="600" cy="375" r="180" fill="none" stroke="${gold}" stroke-opacity="0.25" stroke-dasharray="2 12"/>
  <text x="600" y="400" text-anchor="middle" font-family="Georgia, serif" font-size="64" fill="${cream}" fill-opacity="0.2">360</text>
  <text x="600" y="460" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" letter-spacing="4" fill="${goldSoft}">CASE STUDY</text>
</svg>`;
await sharp(Buffer.from(portraitCover))
  .webp({ quality: 84 })
  .toFile(path.join(root, "public/images/portfolio/placeholder.webp"));

const logoSvg = (size, rounded = true) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="${rounded ? 118 : 0}" fill="${navy}"/>
  <circle cx="256" cy="256" r="168" fill="none" stroke="${gold}" stroke-width="5" stroke-opacity="0.8"/>
  <circle cx="256" cy="256" r="196" fill="none" stroke="${gold}" stroke-width="3" stroke-opacity="0.35" stroke-dasharray="4 16"/>
  <ellipse cx="256" cy="256" rx="190" ry="74" fill="none" stroke="${gold}" stroke-width="7" transform="rotate(-30 256 256)"/>
  <ellipse cx="256" cy="256" rx="190" ry="74" fill="none" stroke="${goldSoft}" stroke-width="5" stroke-opacity="0.55" transform="rotate(30 256 256)"/>
  <text x="256" y="296" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="118" font-weight="700" letter-spacing="-5" fill="${cream}">360</text>
  <text x="256" y="346" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" letter-spacing="6" fill="${goldSoft}">BUSINESS</text>
</svg>`;

fs.writeFileSync(path.join(root, "public/brand/logo.svg"), logoSvg(512, true));
fs.writeFileSync(
  path.join(root, "public/favicon.svg"),
  logoSvg(64, true).replace('width="64" height="64"', 'width="64" height="64"'),
);

const logoBuffer = Buffer.from(logoSvg(512, true));
for (const size of [32, 180, 192, 512]) {
  const name =
    size === 180
      ? "apple-touch-icon.png"
      : size === 32
        ? "icon-32.png"
        : `icon-${size}.png`;
  await sharp(logoBuffer)
    .resize(size, size)
    .png()
    .toFile(path.join(root, "public/icons", name));
}
await sharp(logoBuffer).resize(512, 512).png().toFile(
  path.join(root, "public/brand/logo-512.png"),
);

console.log("Generated OG images, blog covers, logo and icons.");
