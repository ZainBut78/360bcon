import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use | 360 Business Consultants",
  description:
    "The terms that apply to using 360bcon.com, including website content, intellectual property, enquiries, third-party links and limitation of liability.",
  path: "/terms/",
  image: "/og/default.png",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Terms", href: "/terms/" },
];

const lastUpdated = "10 December 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of use"
        description={`The rules for using this website. Last updated ${lastUpdated}.`}
        crumbs={crumbs}
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="article max-w-3xl">
              <p>
                These terms govern your use of <strong>360bcon.com</strong>, operated
                by {site.name}. By using the site, you agree to these terms. If you do
                not agree, please do not use the site.
              </p>

              <h2>1. About this website</h2>
              <p>
                This website provides information about our services, approach,
                pricing starting points and insights. It is a marketing website. It
                does not itself create a client relationship, and nothing on it is a
                binding offer to provide services on particular terms.
              </p>

              <h2>2. Engagements are governed by a separate agreement</h2>
              <p>
                Any project or service we provide is governed by a written proposal,
                scope, contract or statement of work agreed between you and us. If
                there is a conflict between these website terms and a signed
                agreement, the signed agreement prevails for that engagement.
              </p>

              <h2>3. Information is general, not advice</h2>
              <p>
                Articles, guides, pricing ranges and examples are provided for general
                information. They are not professional, legal, financial or
                industry-specific advice for your circumstances. You are responsible
                for evaluating information before relying on it. We aim to keep
                content accurate but do not guarantee that it is complete, current or
                suitable for every situation.
              </p>

              <h2>4. Pricing and availability</h2>
              <p>
                Prices shown on the site are starting points and may change. Third
                party costs such as hosting, domains, advertising spend, software
                licences and payment fees are separate unless expressly included in a
                written quote. Availability of any service depends on our capacity,
                fit and an agreed scope.
              </p>

              <h2>5. Intellectual property</h2>
              <p>
                Unless otherwise stated, the content on this site — including text,
                design, layout, graphics, logos and code — is owned by or licensed to
                us and is protected by applicable intellectual property laws. You may
                view and share links to the site, and print or download pages for your
                own reference. You may not copy, republish, sell, scrape or create
                derivative works from the content for commercial purposes without
                written permission.
              </p>
              <p>
                Ownership of deliverables created for clients is set out in the
                relevant project agreement. Typically, clients receive ownership of
                final approved deliverables on full payment, while we retain rights to
                underlying tools, libraries and general know-how.
              </p>

              <h2>6. Acceptable use</h2>
              <p>You agree not to:</p>
              <ul>
                <li>Use the site in a way that breaks any law or regulation.</li>
                <li>
                  Attempt to gain unauthorised access to the site, its servers or any
                  connected system.
                </li>
                <li>
                  Submit false, misleading, abusive, defamatory, infringing or
                  malicious content through forms or email.
                </li>
                <li>
                  Introduce malware, overload the site, scrape it aggressively or
                  interfere with its normal operation.
                </li>
                <li>
                  Use automated means to submit enquiries or collect contact details.
                </li>
              </ul>

              <h2>7. Enquiries and communications</h2>
              <p>
                Submitting the contact form starts a conversation; it does not
                guarantee that we will accept a project. We may decline work that is
                outside our expertise, conflicts with existing commitments or raises
                legal or ethical concerns. Do not send confidential material before we
                have agreed how it will be handled.
              </p>

              <h2>8. Third-party links and services</h2>
              <p>
                The site may link to third-party websites, tools or platforms. Those
                services are not under our control, and we are not responsible for
                their content, availability, security or practices. Links do not imply
                endorsement. Your use of third-party services is subject to their own
                terms.
              </p>

              <h2>9. Availability and changes</h2>
              <p>
                We aim to keep the site available and accurate, but we do not guarantee
                uninterrupted access. We may change, suspend or withdraw any part of
                the site at any time, including content, services and these terms.
                Updated terms take effect when published on this page.
              </p>

              <h2>10. No guarantees of results</h2>
              <p>
                Search rankings, advertising performance, conversion rates and
                commercial outcomes depend on many factors outside our control,
                including competition, market conditions, platform policies and your
                own operations. We do not guarantee specific rankings, traffic, leads,
                sales or revenue. Any forward-looking statement is an expectation, not
                a promise.
              </p>

              <h2>11. Limitation of liability</h2>
              <p>
                To the fullest extent permitted by law, we are not liable for indirect,
                incidental, special or consequential loss, or for loss of profit,
                revenue, data, goodwill or business opportunity arising from your use
                of this website or reliance on its content. Our total liability in
                connection with this website is limited to the amount you have paid us
                for the specific service giving rise to the claim, or PKR 10,000 if no
                such amount exists.
              </p>
              <p>
                Nothing in these terms excludes liability that cannot lawfully be
                excluded, including liability for fraud or death or personal injury
                caused by negligence.
              </p>

              <h2>12. Indemnity</h2>
              <p>
                You agree to indemnify us against claims, losses and costs arising
                from your misuse of the site, your breach of these terms, or content
                you submit that infringes the rights of another person.
              </p>

              <h2>13. Privacy</h2>
              <p>
                Our handling of personal information is described in our{" "}
                <Link href="/privacy-policy/">privacy policy</Link>, which forms part
                of these terms.
              </p>

              <h2>14. Governing law</h2>
              <p>
                These terms are governed by the laws of Pakistan. Disputes relating to
                this website are subject to the jurisdiction of the courts of
                Islamabad, Pakistan, unless a separate agreement says otherwise. If any
                provision is found unenforceable, the rest remains in effect.
              </p>

              <h2>15. Contact</h2>
              <p>
                Questions about these terms? Email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or use the{" "}
                <Link href="/contact/">contact page</Link>.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-gold-dark">Related</p>
              <ul className="mt-5 space-y-2.5">
                {[
                  { label: "Privacy policy", href: "/privacy-policy/" },
                  { label: "Cookie policy", href: "/cookie-policy/" },
                  { label: "Pricing", href: "/pricing/" },
                  { label: "Contact us", href: "/contact/" },
                ].map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[0.9rem] text-navy transition-colors hover:text-gold-dark"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-sand pt-4 text-[0.76rem] leading-relaxed text-muted">
                These terms are provided for clarity. They are not a substitute for
                advice about your specific legal position.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
