# 360 Business Consultants — website

Production marketing site for **360bcon.com**, built as a fully static Next.js export for Hostinger shared hosting.

- Stack: Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lenis · MDX
- Output: static `out/` directory (`output: "export"`)
- Contact: PHP endpoint at `public/api/contact.php`
- Analytics: GA4 / GTM / Google Ads, consent-gated (Consent Mode v2, denied by default)

Every claim on the site is either a verifiable company fact or clearly marked as a placeholder. No client names, testimonials, ratings, statistics, addresses or portfolio work have been invented.

---

## 1. Requirements

- Node.js 20.9+ (22 LTS recommended)
- npm 10+
- Optional: PHP 8+ for testing the contact endpoint
- Hostinger hosting plan with PHP and Apache (`mod_rewrite`, `mod_headers`, `mod_expires`, `mod_deflate`)

The project uses `npm.cmd` in examples because PowerShell on some Windows machines blocks `npm.ps1`. On macOS/Linux use `npm`.

---

## 2. Local development

```powershell
npm.cmd install
npm.cmd run dev
```

Open <http://localhost:3000>.

Build and preview the static export exactly as it will be deployed:

```powershell
npm.cmd run build
npm.cmd run serve
```

Open <http://localhost:4173>.

Useful scripts:

| Script | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Generates brand/OG/blog images, then exports the site to `out/` |
| `npm run prebuild` | Only the image generation step |
| `npm run serve` | Serves `out/` locally on port 4173 |
| `npm run lint` | ESLint |
| `npm run validate` | Runs the HTML/SEO validation script against `out/` |
| `npm run check` | Lint, build and validate in one go |

The build runs `scripts/generate-images.mjs` first. It creates OG PNGs, favicons, the brand logo PNGs and blog cover WebP files from deterministic SVG templates. They are committed through the generated `public/` files and regenerated on each build.

---

## 3. Deploying to Hostinger

1. Run `npm.cmd run check` locally and confirm there are no errors. `npm run build` creates the `out/` folder.
2. In hPanel, open **Files → File Manager** for your domain (usually `public_html`).
3. Upload **the contents of `out/`**, not the `out` folder itself. The result should be:

   ```
   public_html/
     index.html
     about/index.html
     services/index.html
     services/website-development/index.html
     _next/...
     api/contact.php
     og/...
     .htaccess
     robots.txt
     sitemap.xml
     llms.txt
     llms-full.txt
   ```

4. Confirm **Force HTTPS** is enabled in hPanel. The `.htaccess` also redirects HTTP to HTTPS and `www` to non-`www`.
5. Set the PHP version to 8.1+ in hPanel.
6. Test:
   - `/` loads over HTTPS.
   - `/services/website-development/` loads directly (not just via client-side navigation).
   - `/contact/` submits and redirects to `/thank-you/`.
   - `/sitemap.xml`, `/robots.txt`, `/llms.txt` are reachable.
   - A non-existent URL shows the branded 404 page.

### Notes

- Do not upload `node_modules`, `src`, `content` or `.next`. Only `out/`.
- `.htaccess` is copied from `public/` automatically. If your file manager hides dotfiles, enable “show hidden files”.
- If your host serves the site from a subdirectory, change `site.url` in `src/config/site.ts` and the rewrite rules accordingly.
- If Hostinger uses LiteSpeed instead of Apache, the `.htaccess` directives are generally still honoured. Verify security headers in the browser network tab after deployment.

---

## 4. Contact form configuration

`public/api/contact.php` receives JSON, validates and sanitises it, rejects honeypot/timing spam, rate-limits by IP, and sends mail to **360bconsultants@gmail.com**.

Default behaviour uses PHP `mail()`. On shared hosting this can land in spam. The recommended production setup is SMTP with PHPMailer:

1. Create a mailbox such as `no-reply@360bcon.com` in hPanel.
2. Upload PHPMailer (Composer or manual files) outside the web root, or use an available SMTP plugin path.
3. Replace the `mail()` block in `contact.php` with the PHPMailer example at the top of the file.
4. Set the SMTP password via an environment variable or a config file outside `public_html`. Never commit credentials.

Also configure SPF, DKIM and DMARC for the sending domain in Hostinger DNS. Without them, deliverability is unreliable regardless of the code.

The endpoint only accepts `POST`, sets no-store headers, and allows requests from `https://360bcon.com` / `https://www.360bcon.com`. Adjust `$allowedOrigin` if you test on a different domain.

Form behaviour:

- Honeypot field: `website`
- Client timestamp: `ts` (milliseconds). Submissions under 2 seconds or older than 24 hours are rejected.
- Success redirect: `/thank-you/` (noindex)
- Conversion events: `generate_lead` pushed to `dataLayer`, plus Google Ads conversion when an Ads ID is configured.

PHP is not required to build the site. Test the endpoint on the server or in a local PHP environment.

---

## 5. Analytics and consent

IDs live in `src/config/site.ts` and can be overridden with environment variables at build time:

```bash
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_AW_ID=AW-XXXXXXXXX
```

Placeholder detection is centralised in `isPlaceholder()`. While an ID contains `TODO` or `XXXX`, the corresponding script **does not load**. The cookie banner still records the visitor's choice and applies it once IDs are configured.

Consent behaviour:

- Consent Mode v2 defaults to `denied` for `ad_storage`, `ad_user_data`, `ad_personalization` and `analytics_storage`.
- `functionality_storage` and `security_storage` are granted because they are required for the site to function.
- Clicking **Accept all** stores the choice in `localStorage` under `360bc-cookie-consent` and updates consent.
- Clicking **Reject non-essential** keeps non-essential storage denied.
- Clearing site data shows the banner again.

Set real IDs before launch, then verify in Google Tag Assistant and the browser network tab that tags only fire after consent.

---

## 6. Editing content

### Site facts

`src/config/site.ts` is the single source of truth for name, URL, email, WhatsApp, phone, address, social links, founder, team lead and analytics IDs. Update it there, not in individual pages.

### Services, industries, locations

- `src/data/services.ts` — 8 services, each with intro, inclusions, benefits, tech, FAQs, related links and SEO fields.
- `src/data/industries.ts` — 10 industry pages.
- `src/data/locations.ts` — 4 city pages (Islamabad, Rawalpindi, Lahore, Karachi).
- `src/data/faqs.ts` — home, general and pricing FAQs.
- `src/data/pricing.ts` — packages and notes.
- `src/data/content.ts` — process, difference cards, AI features, tech stack.
- `src/data/portfolio.ts` — intentionally empty, with a commented example.

Adding a service requires a new object in `services` with a unique `slug`. The route is generated automatically from `serviceSlugs`, as are the sitemap entry, footer link, header dropdown and service card. The same pattern applies to industries and locations.

### Blog

Posts live in `content/blog/*.mdx`. Frontmatter:

```yaml
---
title: "Post title"
description: "Meta description"
date: "2026-11-03"
updated: "2026-12-02"
author: "Zain Butt"
category: "Restaurants"
tags: ["restaurants", "online ordering"]
cover: "/images/blog/restaurant-online-ordering.webp"
coverAlt: "Description of the cover image"
faqs:
  - q: "Question?"
    a: "Answer."
---
```

To add a post:

1. Create `content/blog/your-slug.mdx`.
2. Add a cover image under `public/images/blog/` (or extend `scripts/generate-images.mjs`).
3. Add the slug to the `blogCovers` array if you want a generated cover.
4. Rebuild. The listing, sitemap and JSON-LD update automatically.

Do not create a cover with stock imagery of people or businesses you cannot verify as your own work.

---

## 7. SEO implementation

- One `<h1>` per page, enforced by `scripts/validate-html.mjs`.
- Unique title, meta description, canonical, Open Graph and Twitter tags on every page via `src/lib/seo.ts`.
- JSON-LD: `Organization` + `ProfessionalService` + `LocalBusiness`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`, `BlogPosting`. Placeholders are omitted from schema.
- `sitemap.xml` and `robots.txt` generated at build.
- `llms.txt` and `llms-full.txt` for AI assistants, containing only verifiable information.
- Trailing-slash internal links and canonical URLs.
- `thank-you/` is `noindex, nofollow`; the 404 page is excluded from the sitemap.
- All images have descriptive alt text; decorative SVG art is `aria-hidden`.
- Reduced motion is respected: Lenis is not started, CSS animations stop, Framer Motion components render static.
- Focus styles, a skip link, native `<details>` FAQs and labelled form fields support keyboard and screen-reader use.

Run `npm run validate` after every content or route change. It checks routes, titles, descriptions, canonicals, H1 count, JSON-LD parsing, internal links, assets, sitemap coverage, required public files and blog word counts.

---

## 8. Pre-launch checklist (TODO)

### Must do before launch

- [ ] Replace `TODO` street address and postal code in `src/config/site.ts`. If you do not have a public office, keep the address omitted rather than inventing one.
- [ ] Replace `TODO` geo coordinates, founding date, Facebook and Instagram links.
- [ ] Set real `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GTM_ID` and `NEXT_PUBLIC_AW_ID`.
- [ ] Configure SMTP for the contact endpoint and test delivery to `360bconsultants@gmail.com`.
- [ ] Configure SPF, DKIM and DMARC in Hostinger DNS.
- [ ] Verify the phone and WhatsApp numbers with the client.
- [ ] Confirm the Starter price (PKR 70,000+) is still current.
- [ ] Add real social profile URLs or remove the social icon.
- [ ] Add real portfolio case studies to `src/data/portfolio.ts` only with written client permission and verifiable outcomes.
- [ ] Submit `https://360bcon.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Test the site on a real mid-range Android phone over mobile data.

### Recommended

- [ ] Add testimonials only after obtaining real, permissioned quotes. `Testimonials.tsx` exists but is deliberately not rendered.
- [ ] Add a privacy-friendly map embed only after deciding on cookie implications.
- [ ] Add a real office address and Google Business Profile once confirmed.
- [ ] Review all policy pages with the client and, if needed, a lawyer.
- [ ] Add case studies under `/portfolio/` as separate routes when there are at least two.
- [ ] Set up uptime monitoring and a backup routine for the static files.
- [ ] Re-run Lighthouse on the live URL, not just localhost, and record mobile scores.
- [ ] Consider adding an RSS feed if blog volume grows.

### Do not do

- Do not invent clients, reviews, ratings, awards, team members, statistics or addresses.
- Do not promise guaranteed rankings, traffic or leads.
- Do not add a stock photo of an office and present it as your premises.
- Do not enable analytics before consent logic is verified.
- Do not commit SMTP passwords or API keys to the repository.

---

## 9. Accessibility and performance notes

- Fonts are loaded with `next/font` (Fraunces + Inter) and exposed as CSS variables.
- The hero headline is present in the initial HTML and animated with CSS transforms only, protecting LCP.
- Framer Motion is confined to small client components. The site shell, page content and SEO tags are server-rendered.
- `next/image` is used with `images.unoptimized` for static export; images are pre-sized and served in modern formats where generated.
- Lenis is skipped when `prefers-reduced-motion: reduce` is set.
- The marquee pauses on hover and focus, and stops entirely for reduced motion.
- FAQ accordions are native `<details>` elements, so they work without JavaScript.

---

## 10. Project structure

```
content/blog/                 MDX articles
public/                       Static files copied to out/
  api/contact.php             Form endpoint
  .htaccess                   Apache config
  llms.txt, llms-full.txt     AI context files
scripts/
  generate-images.mjs         OG, covers, logo, icons
  validate-html.mjs           Post-build validation
src/
  app/                        Routes, layout, sitemap, robots
  components/                 Layout, sections, UI, motion, forms, SEO
  config/site.ts              Site facts and analytics IDs
  data/                       Services, industries, locations, FAQs, pricing
  lib/                        SEO, schema, MDX, utilities
```

---

## 11. Troubleshooting

**`npm.ps1 cannot be loaded` (Windows)** — use `npm.cmd run build` or change the PowerShell execution policy.

**Build fails on an icon import** — `lucide-react` changes exports between versions. Check the icon exists in the installed version (`node -e "console.log('Icon' in require('lucide-react'))"`).

**Images missing after deploy** — upload the `out/_next` folder and `out/og`, `out/icons`, `out/brand`, `out/images`. Most upload issues are an incomplete `out/` transfer.

**Contact form returns 500** — PHP mail is probably unavailable. Configure SMTP/PHPMailer and check the hosting error log.

**Form says “This form expired”** — the page was open for more than 24 hours, or the client clock is badly wrong. Reload and submit again.

**Sitemap has an unexpected URL** — check `src/app/sitemap.ts` and the data arrays. Every slug is included automatically.

**Validation fails on a new page** — read the error label. It usually names the route and the missing or duplicate tag.

---

## 12. License and ownership

The site content, brand assets and code were produced for 360 Business Consultants. Client project deliverables are governed by their individual agreements. Third-party libraries retain their own licences.
