import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy | 360 Business Consultants",
  description:
    "Which cookies 360bcon.com uses, what they do, how consent works and how to accept, reject or clear non-essential cookies and analytics.",
  path: "/cookie-policy/",
  image: "/og/default.png",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Cookie policy", href: "/cookie-policy/" },
];

const lastUpdated = "10 December 2026";

const cookieTable = [
  {
    name: "360bc-cookie-consent",
    type: "Essential (local storage)",
    purpose: "Remembers whether you accepted or rejected non-essential cookies.",
    duration: "Until cleared",
  },
  {
    name: "_ga, _ga_*",
    type: "Analytics (Google Analytics 4)",
    purpose: "Distinguishes users and sessions so we can understand site usage.",
    duration: "Up to 2 years",
  },
  {
    name: "_gid",
    type: "Analytics",
    purpose: "Distinguishes users for reporting where used by the configured tag.",
    duration: "24 hours",
  },
  {
    name: "gtm_* / dataLayer",
    type: "Tag management",
    purpose: "Supports Google Tag Manager and consent-aware tag loading.",
    duration: "Session to 2 years depending on tag",
  },
  {
    name: "_gcl_au",
    type: "Advertising (Google Ads)",
    purpose: "Measures advertising performance where Ads measurement is enabled and consented.",
    duration: "Up to 90 days",
  },
];

export default function CookiePolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Cookie policy"
        description={`What the site stores in your browser and why. Last updated ${lastUpdated}.`}
        crumbs={crumbs}
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="article max-w-3xl">
              <h2>1. What cookies are</h2>
              <p>
                Cookies are small text files stored by your browser when you visit a
                website. Similar technologies include local storage, pixels and tags.
                They help a site remember preferences, keep working correctly and
                measure how it is used. Some are set by us; others are set by
                third-party services we use.
              </p>

              <h2>2. Our approach to consent</h2>
              <p>
                We keep non-essential cookies off until you choose to accept them. When
                you first visit, a banner lets you accept or reject analytics and
                advertising storage. We implement Google Consent Mode with analytics,
                advertising and personalisation storage set to{" "}
                <strong>denied by default</strong>. If you accept, the relevant
                consent signals are updated and measurement tags may load. If you
                reject, non-essential tags stay blocked.
              </p>
              <p>
                Essential storage is used regardless of consent because it is needed to
                remember your choice and keep the site functioning. It does not track
                you across other websites.
              </p>

              <h2>3. Categories we use</h2>
              <ul>
                <li>
                  <strong>Essential.</strong> Required for the site and consent
                  preference to work. These cannot be switched off through the banner.
                </li>
                <li>
                  <strong>Analytics.</strong> Help us understand which pages are used,
                  how visitors arrive and where the site can be improved. Loaded only
                  with consent.
                </li>
                <li>
                  <strong>Advertising.</strong> Used to measure the performance of our
                  own campaigns where enabled. Loaded only with consent. We do not use
                  this site to build advertising profiles for unrelated third parties.
                </li>
              </ul>

              <h2>4. Cookies and storage we may use</h2>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Category</th>
                      <th>Purpose</th>
                      <th>Typical duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cookieTable.map((row) => (
                      <tr key={row.name}>
                        <td>
                          <code>{row.name}</code>
                        </td>
                        <td>{row.type}</td>
                        <td>{row.purpose}</td>
                        <td>{row.duration}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                The exact cookies set can vary with the analytics and tag configuration
                enabled at the time. If measurement IDs are not configured, analytics
                and advertising scripts do not load at all.
              </p>

              <h2>5. Managing your choice</h2>
              <p>
                You can accept or reject non-essential cookies using the banner shown
                on your first visit. To change your choice later, clear the site data
                for <strong>360bcon.com</strong> in your browser settings, then reload
                the site and choose again. The banner will reappear.
              </p>
              <p>
                You can also block or delete cookies entirely through your browser.
                Most browsers explain this in their help section. Blocking essential
                storage may affect how the consent banner behaves. Browser-level
                opt-outs and extensions may also prevent analytics from running.
              </p>

              <h2>6. Third-party services</h2>
              <p>
                Where enabled, Google Analytics, Google Tag Manager and Google Ads may
                set cookies or receive signals. Google&apos;s own policies govern its
                processing. You can learn more and manage Google ad personalisation
                through your Google account settings and the browser controls Google
                provides.
              </p>
              <p>
                Hosting and form delivery providers may process technical data such as
                IP address and request logs to keep the service secure and operational.
                These are not used for cross-site advertising.
              </p>

              <h2>7. Do Not Track and regional signals</h2>
              <p>
                Browser &quot;Do Not Track&quot; signals are interpreted inconsistently
                across the industry. Because we block non-essential tags until consent,
                the default state is already privacy-protective. If you use a
                recognised opt-out signal in your region, we aim to respect applicable
                requirements alongside the consent banner.
              </p>

              <h2>8. Changes to this policy</h2>
              <p>
                If we add or remove tools that affect cookies, we will update this page
                and the date above. Significant changes will be reflected in the banner
                or a site notice where appropriate.
              </p>

              <h2>9. More information</h2>
              <p>
                For how we handle personal information more broadly, see our{" "}
                <Link href="/privacy-policy/">privacy policy</Link>. For questions about
                cookies, email <a href={`mailto:${site.email}`}>{site.email}</a> or use
                the <Link href="/contact/">contact page</Link>.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-gold-dark">Quick summary</p>
              <ul className="mt-5 space-y-3 text-[0.86rem] leading-relaxed text-muted">
                <li>Non-essential cookies are blocked by default.</li>
                <li>Consent Mode v2 is denied until you choose.</li>
                <li>Essential storage remembers your preference.</li>
                <li>You can clear your choice at any time.</li>
              </ul>
              <div className="mt-6 border-t border-sand pt-4">
                <p className="text-[0.76rem] leading-relaxed text-muted">
                  Related:{" "}
                  <Link
                    href="/privacy-policy/"
                    className="text-navy underline decoration-gold underline-offset-2"
                  >
                    Privacy policy
                  </Link>{" "}
                  ·{" "}
                  <Link
                    href="/terms/"
                    className="text-navy underline decoration-gold underline-offset-2"
                  >
                    Terms
                  </Link>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
