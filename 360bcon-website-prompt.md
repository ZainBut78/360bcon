# Build Prompt — 360 Business Consultants Website (360bcon.com)

You are a senior Next.js + SEO engineer. Build a production-ready, SEO-first marketing website for **360 Business Consultants**, a creative technology and business consultancy (websites, AI agents & automation, software, digital marketing/SEO, Google Ads, branding, business consulting). Domain: **https://360bcon.com**. Language: **English only**.

Work step by step. After each phase, run `npm run build` and fix every error and warning before moving on. Don't stop until all of the Acceptance Checklist at the end passes.

---

## 1. Tech stack (fixed — do not change)

- **Next.js (latest stable, App Router) + TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lenis** for smooth scrolling
- **MDX** for blog posts (`@next/mdx` or `next-mdx-remote`, plus `gray-matter` for frontmatter)
- **lucide-react** for icons
- Fonts via `next/font` (self-hosted): **"Fraunces"** or **"Playfair Display"** for headings, **"Inter"** for body text

### Hosting constraint: Hostinger shared hosting (no Node server)
The site **must be a fully static export**:
- `next.config` → `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`
- No API routes, no server actions, no middleware, no ISR, no `headers()`/`cookies()`
- `npm run build` must produce an `out/` folder that is uploaded straight to `public_html`
- Add `public/.htaccess` with: force HTTPS, force non-www → `https://360bcon.com`, a custom 404 (`ErrorDocument 404 /404.html`), gzip/deflate compression, long cache headers for static assets (`/_next/static/*`, images, fonts), and basic security headers (X-Content-Type-Options, Referrer-Policy, X-Frame-Options SAMEORIGIN)
- Use `next/image` with explicit width/height (unoptimized), and supply **WebP** images

---

## 2. Brand & design system

### Colors (from the company profile — use exactly these as Tailwind theme tokens)
| Token | Hex | Use |
|---|---|---|
| `navy` | `#0E2748` | Primary: dark sections, header, footer, buttons |
| `navy-700` | `#153257` | Hover/cards on navy |
| `gold` | `#AD8959` | Accent: highlights, underlines, numbers, icons, CTA borders |
| `cream` | `#FAF7F0` | Main light background |
| `sand` | `#D4CDC3` | Borders, dividers |
| `ink` | `#1A1718` | Body text on light backgrounds |
| `muted` | `#636361` | Secondary text |

Check that text contrast meets WCAG AA (gold on cream may fail for small text — use gold only for large text, numbers and decoration, or darken it slightly for small text).

### Tagline & voice
- Tagline: **"Your Business. Our Solutions. One Vision."**
- Voice: confident, premium, business-first, clear. Short sentences. No hype or fake numbers.

### Layout & feel — modeled on artefact.com
Copy the UX and layout patterns of artefact.com, **not** its content or assets:
- Big editorial hero with very large heading typography, lots of white space, and one strong CTA
- Alternating cream and navy full-width sections
- Numbered labels on cards and sections ("01", "02"…)
- Large statement sections (one bold sentence across the width)
- Card grids with hover states
- An infinite logo marquee (technology/tool logos — see below)
- A "Talk to our team" contact section with a guided form
- A sticky header that hides on scroll down and shows on scroll up, plus a full-screen overlay menu on mobile
- A rich footer with columns

### Animations (subtle, premium, performant)
- Lenis smooth scroll site-wide
- Hero: headline words reveal line by line (mask/slide-up stagger)
- Sections fade/slide up on scroll (`whileInView`, once only)
- Number counters that count up when in view
- Infinite horizontal marquee of tech logos (pure CSS animation)
- Card hover: lift, gold border/underline, arrow nudge
- Magnetic CTA button effect on desktop only
- A decorative "360°" ring/orbit motif in the hero (SVG, slow rotation)
- **Must respect `prefers-reduced-motion`** (turn off motion entirely when it's set)
- Animate only transform/opacity, so there's no layout shift. Don't let animations hurt LCP: the hero text must be visible in the initial HTML and must not wait on JavaScript.

---

## 3. Site config (single source of truth)

Create `src/config/site.ts` with all of this, and use it everywhere (metadata, schema, footer, contact):
```ts
name: "360 Business Consultants"
shortName: "360BC"
url: "https://360bcon.com"
tagline: "Your Business. Our Solutions. One Vision."
description: "Creative technology and business consultancy in Pakistan — website development, AI agents & automation, custom software, SEO, Google Ads and digital marketing for businesses in Pakistan, UK and UAE."
email: "360bconsultants@gmail.com"
whatsapp: "+923315071714"   // display: +92 331 5071714
phone: "+923315071714"
address: { street: "TODO", city: "Islamabad", region: "Islamabad Capital Territory", postalCode: "TODO", country: "PK" }  // leave TODO placeholders
geo: { lat: TODO, lng: TODO }
regions: ["Pakistan", "United Kingdom", "UAE", "South Asia"]
founder: "Syed Sarim"
teamLead: "Zain Butt"
social: { linkedin: "https://www.linkedin.com/in/syed-sarim-126202312", facebook: "TODO", instagram: "TODO" }
gaId: "G-XXXXXXX", gtmId: "GTM-XXXXXXX"   // placeholders
```
Leave every unknown value as a clear `TODO`. **Never invent** an address, phone number, review, rating, client name or statistic.

---

## 4. Pages & routes (each page is its own SEO landing page)

### Core
- `/` Home
- `/about/` About Us & Our Story (vision, the 360 difference, team: Syed Sarim — Founder; Zain Butt — Team Lead; office team)
- `/services/` Services hub
- `/industries/` Industries hub
- `/pricing/` Pricing & Packages
- `/portfolio/` Portfolio — **build the page template and the case-study card component, but load its data from `src/data/portfolio.ts`, and leave that file with an EMPTY array plus a commented example entry.** If the array is empty, show a tasteful "Case studies coming soon — talk to us" block. Don't make up any projects or client names.
- `/blog/` Blog listing + `/blog/[slug]/` post pages (MDX, from `content/blog/`)
- `/contact/` Contact (form, WhatsApp, email, map placeholder)
- `/careers/`
- `/faq/`
- `/privacy-policy/`, `/terms/`, `/cookie-policy/` (real, complete policy text that mentions Google Analytics, Google Ads conversion tracking and cookies — Google Ads requires this)
- `/thank-you/` (after form submit; this is where Google Ads/GA4 conversions fire) — `noindex`
- `404` custom page

### Service pages — `/services/[slug]/` (generate statically from `src/data/services.ts`)
1. `website-development` — Website Design & Development
2. `ai-agents-automation` — AI Agents & Intelligent Automation (support agents, lead-qualification bots, WhatsApp automation)
3. `custom-software-development` — Software, ERP/CRM, Mobile Apps
4. `seo-services` — SEO (technical, on-page, local SEO, content)
5. `google-ads-management` — Google Ads Management (Search, Performance Max, conversion tracking, landing pages)
6. `social-media-marketing` — Meta/Social Ads & Social Media
7. `branding-design` — Branding & Creative Design
8. `business-consulting` — Business Consulting & Strategy

Every service page includes: H1 with the primary keyword; a short intro; "What's included"; a process section (Discover → Design → Develop → Launch → Grow); benefits; related industries; the tech stack (where relevant); 5–8 FAQs (with FAQPage schema); a CTA band; and links to related services. Target **800–1,200 words** of useful, original copy per page.

### Industry pages — `/industries/[slug]/` (from `src/data/industries.ts`)
corporate-business, ecommerce, restaurants-food, real-estate-construction, healthcare-clinics, education-institutes (LMS), hotels-travel-tourism, interiors-flooring-retail, manufacturing-export, startups-saas.
Each one covers: the industry's problems, the features we build (taken from the company profile — e.g. restaurants: menus, online ordering, reservations, delivery tracking, loyalty), recommended services, FAQs, and a CTA. Aim for 600–900 words.

### Local SEO city pages — `/locations/[city]/`
islamabad, rawalpindi, lahore, karachi — e.g. "Web Development & Digital Marketing Agency in Islamabad". Each page needs **genuinely different** content: local business context, the services offered there, and FAQs. No copy-paste duplication with just the city name swapped. Add a `/locations/` hub page.

---

## 5. Home page sections (in this order)

1. **Hero** — H1: "Websites, AI & Digital Growth for Businesses That Want to Lead" (or similar, keyword-rich); the tagline; a short subtext; CTAs "Talk to our team" and "Explore services"; the 360° ring motif
2. **Statement** — large text: "Today, your customers meet your business online before they ever meet you."
3. **Stats row** (counters): 360° complete solutions · 3 regions (PK · UK · UAE) · 24/7 AI-powered customer response · 1 dedicated team per project. Use only these — no made-up numbers.
4. **Services grid** — 8 numbered cards (01–08) linking to the service pages
5. **The 360 Difference** — 4 cards: Premium by design / Built for your niche / Business-first thinking / Partnership after launch
6. **Industries** — a tabbed or horizontal-scroll list of all 10 industries, linking to their pages
7. **AI Agents & Advanced Features** — 9 capability items (AI support agent, lead qualification bot, WhatsApp automation, AI content & SEO tools, booking & payments, CRM/ERP integration, dashboards, mobile apps, marketplaces)
8. **Tech marquee** — React/Next.js, Node.js, Laravel, WordPress, Python/Django, Shopify, Flutter, .NET, MySQL/PostgreSQL, MongoDB (use simple SVG icons or text pills; no copyrighted logo files you don't have)
9. **Process** — 5 steps: Discover → Design → Develop → Launch → Grow (animated timeline)
10. **Portfolio teaser** — reads from `portfolio.ts`; the section is hidden if the array is empty
11. **Pricing teaser** — Starter (PKR 70,000+), Premium (quoted by scope, "Most popular"), Enterprise (quoted by scope), using the feature lists from the profile
12. **FAQ** — 6 questions, with FAQPage schema
13. **Latest from the blog** — 3 posts
14. **"Talk to our team" contact section**
15. **Footer**

**No testimonials section** until real reviews exist (build the component, but don't render it).

---

## 6. Contact form (works on Hostinger shared hosting)

- A client-side form: name, email, phone/WhatsApp, company, service (dropdown), budget range, message. Add a honeypot field and a timestamp check for spam.
- Submit with `fetch` POST to `/api/contact.php` → create `public/api/contact.php`:
  - Validate and sanitize all inputs
  - Send email to `360bconsultants@gmail.com` with PHP `mail()` (with a comment showing how to switch to PHPMailer + Hostinger SMTP)
  - Return JSON `{ ok: true }`; basic rate-limiting via session/IP file
- On success, redirect to `/thank-you/`
- A floating WhatsApp button site-wide (`https://wa.me/923315071714` with a prefilled message)
- Push a `generate_lead` event to the dataLayer on success (for GA4/Google Ads conversion tracking)

---

## 7. SEO requirements (top priority)

- **Metadata API** on every page: unique `title` (≤60 chars, pattern `Primary Keyword | 360 Business Consultants`), unique `description` (140–160 chars), a `canonical` (absolute, with trailing slash), Open Graph + Twitter cards, and `robots`
- **OG images**: generate static OG images at build time (or one branded default plus per-section variants) at 1200×630
- **Exactly one H1 per page**, logical H2/H3 hierarchy, descriptive alt text on every image
- **JSON-LD structured data** (one reusable `<JsonLd>` component):
  - Site-wide: `Organization` + `ProfessionalService`/`LocalBusiness` (name, url, logo, email, telephone, address, areaServed, sameAs, founder) and `WebSite`
  - Service pages: `Service` (provider = Organization, areaServed)
  - All inner pages: `BreadcrumbList` (plus visible breadcrumbs)
  - FAQ blocks: `FAQPage`
  - Blog posts: `BlogPosting` / `Article` (author, datePublished, dateModified, image)
  - Validate that the JSON is well-formed
- `app/sitemap.ts` → `sitemap.xml` listing all static, service, industry, location and blog URLs (with `lastModified`)
- `app/robots.ts` → `robots.txt` that allows everything except `/thank-you/` and `/api/`, and points to the sitemap
- **Internal linking**: services ↔ industries ↔ locations ↔ blog posts; footer links to every service and industry page
- Clean, keyword-based URLs, all lowercase with hyphens
- Self-hosted fonts with `display: swap`, and preload the hero font
- **Core Web Vitals targets**: Lighthouse **95+ on Performance, Accessibility, Best Practices and SEO** (mobile). LCP < 2.0s, CLS < 0.05. Keep JS small — Framer Motion only in client components that need it, with everything else as server components.
- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`), and a skip-to-content link

---

## 8. GEO / LLM visibility (so AI assistants can understand and recommend the company)

- `public/llms.txt` (and `llms-full.txt`): a plain-markdown summary of who we are, services, industries, locations, pricing starting point, contact details, and links to the key pages
- On the About page, a clear "Company facts" block: what we do, where, who leads it, regions served, contact — written as plain factual sentences
- Name, address and phone (NAP) identical everywhere, from `site.ts`
- Every service and industry page opens with a 2–3 sentence direct answer summary (the "what is it / who is it for" pattern), then the details
- FAQ sections written as real questions people ask ("How much does a website cost in Pakistan?", "Do you build AI chatbots for WhatsApp?")

---

## 9. Analytics & Google Ads readiness

- GA4 + Google Tag Manager loaded with `next/script` (`afterInteractive`), with IDs from `site.ts`. Don't load them if the ID is still a placeholder.
- A simple cookie consent banner (accept/reject) wired to **Google Consent Mode v2** (default: denied)
- The `/thank-you/` page fires the conversion event
- Privacy policy covers data collection, cookies, Google Analytics/Ads, and the contact form

---

## 10. Content

- Write all page copy yourself, based on the company details in this prompt: professional, original and specific — **no lorem ipsum**
- Create **5 starter blog posts** in MDX (1,000+ words each, with proper headings, internal links and FAQs):
  1. How Much Does a Website Cost in Pakistan? (2026 Guide)
  2. AI Chatbots for Business in Pakistan: WhatsApp & Website Automation
  3. Local SEO Guide for Businesses in Islamabad & Lahore
  4. Google Ads vs SEO: Which Is Better for Your Business?
  5. Why Your Restaurant Needs Online Ordering on Its Own Website
- Blog frontmatter: title, description, date, updated, author, category, tags, cover image. Blog listing has category filtering and reading time.
- Placeholder images: generate tasteful abstract SVG/gradient graphics in the brand colors. **No stock photos of people, no fake screenshots, no third-party brand logos you don't have rights to.**

---

## 11. Project structure

```
src/
  app/            (routes, layout.tsx, sitemap.ts, robots.ts, not-found.tsx)
  components/     (ui/, sections/, layout/, seo/JsonLd.tsx, motion/)
  config/site.ts
  data/           (services.ts, industries.ts, locations.ts, portfolio.ts, faqs.ts, pricing.ts)
  lib/            (mdx.ts, seo.ts — a buildMetadata() helper)
content/blog/*.mdx
public/           (.htaccess, api/contact.php, llms.txt, favicon set, og images, manifest)
```
Add a favicon set + `site.webmanifest` (use a simple "360" monogram in navy/gold as the placeholder logo SVG).

---

## 12. Acceptance checklist (run these yourself and fix until all pass)

1. `npm run build` completes with zero errors and zero TypeScript/ESLint errors, and produces `out/`
2. Serve `out/` locally (`npx serve out`) and open every route — no 404s, no console errors, no hydration warnings
3. Lighthouse (mobile) on Home, one service page and one blog post: Performance, Accessibility, Best Practices and SEO all ≥ 95
4. Every page has a unique title, meta description, canonical and exactly one H1 (write a small script that crawls `out/**/*.html` and reports duplicates or missing tags)
5. JSON-LD parses on every page (the script checks this too); FAQPage/Service/BreadcrumbList/Organization are present where specified
6. `sitemap.xml`, `robots.txt` and `llms.txt` exist in `out/` and list the correct absolute `https://360bcon.com/...` URLs
7. Mobile (375px), tablet and desktop layouts look correct; the mobile menu works; keyboard navigation and focus states work
8. Animations are smooth and turn off under `prefers-reduced-motion`
9. The contact form validates on the client; `contact.php` passes `php -l` (if PHP is available)
10. No invented clients, testimonials, reviews, ratings or statistics anywhere in the site
11. A `README.md` with: local dev, build, the **Hostinger deploy steps** (build → upload the contents of `out/` to `public_html` via File Manager/FTP → confirm `.htaccess` → set SSL), how to add a blog post, how to add a portfolio item, and a list of every `TODO` placeholder to fill in

When you're done, give me a short summary: the routes built, the Lighthouse scores, and the remaining TODOs.
