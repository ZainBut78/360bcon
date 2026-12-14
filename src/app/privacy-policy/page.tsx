import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | 360 Business Consultants",
  description:
    "How 360 Business Consultants collects, uses, stores and protects personal information submitted through 360bcon.com, and the rights available to you.",
  path: "/privacy-policy/",
  image: "/og/default.png",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Privacy policy", href: "/privacy-policy/" },
];

const lastUpdated = "10 December 2026";

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy"
        description={`How we handle personal information. Last updated ${lastUpdated}.`}
        crumbs={crumbs}
      />

      <section className="bg-cream py-14 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <div className="article max-w-3xl">
              <p>
                This policy explains what personal information 360 Business
                Consultants (&quot;360BC&quot;, &quot;we&quot;, &quot;us&quot;)
                collects through <strong>360bcon.com</strong>, why we collect it,
                how it is used and the choices you have. It is written in plain
                language. If anything is unclear, contact us using the details at
                the end.
              </p>

              <h2>1. Who is responsible for your information</h2>
              <p>
                {site.name} is responsible for the personal information described in
                this policy. We are based in {site.address.city},{" "}
                {site.address.countryName}. Our general contact email is{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>.
              </p>

              <h2>2. Information we collect</h2>
              <p>We collect information in three main ways:</p>
              <ul>
                <li>
                  <strong>Information you give us.</strong> When you submit the
                  contact form, email us or message us on WhatsApp, you may provide
                  your name, email address, phone number, company name, service
                  interest, budget range and the content of your message.
                </li>
                <li>
                  <strong>Information collected automatically.</strong> If you
                  consent to analytics, we collect information about how the site is
                  used, such as pages viewed, approximate location derived from IP
                  address, device and browser type, referral source and interactions
                  with forms. Analytics does not load until you accept
                  non-essential cookies.
                </li>
                <li>
                  <strong>Information from correspondence.</strong> If we exchange
                  emails, calls, messages or documents during an enquiry or project,
                  we retain that correspondence as part of the business record.
                </li>
              </ul>
              <p>
                We do not intentionally collect sensitive personal data through this
                website. Please do not send sensitive information through the contact
                form.
              </p>

              <h2>3. Why we use your information</h2>
              <ul>
                <li>To respond to your enquiry and provide the information you ask for.</li>
                <li>To prepare proposals, scopes, quotes and contracts.</li>
                <li>To deliver services and communicate about active work.</li>
                <li>To improve the website, its content and its performance.</li>
                <li>
                  To measure the effectiveness of our own marketing, only where you
                  have consented to analytics and advertising cookies.
                </li>
                <li>To meet legal, accounting and tax obligations.</li>
                <li>To prevent spam, abuse and security incidents.</li>
              </ul>

              <h2>4. Legal basis for processing</h2>
              <p>
                Where the UK or EU General Data Protection Regulation applies, we
                rely on the following legal bases:
              </p>
              <ul>
                <li>
                  <strong>Legitimate interests</strong> — responding to business
                  enquiries, operating and securing the website, and improving our
                  services.
                </li>
                <li>
                  <strong>Consent</strong> — loading analytics and advertising
                  cookies, which is optional and can be withdrawn at any time.
                </li>
                <li>
                  <strong>Contract</strong> — processing necessary to deliver an
                  agreed project or service.
                </li>
                <li>
                  <strong>Legal obligation</strong> — retaining records where the law
                  requires it.
                </li>
              </ul>

              <h2>5. Cookies and analytics</h2>
              <p>
                The website uses essential storage to remember your cookie choice and
                to keep the site working. Non-essential analytics and advertising
                cookies are blocked by default and only activate if you choose
                &quot;Accept all&quot;. You can change your choice by clearing the
                stored preference in your browser, or by using the cookie controls
                described in our{" "}
                <Link href="/cookie-policy/">cookie policy</Link>.
              </p>
              <p>
                We use Google Analytics and may use Google Ads measurement when
                configured. Google may process data outside your country. Where
                required, we rely on Google&apos;s standard contractual clauses and
                consent settings, including Consent Mode.
              </p>

              <h2>6. Who we share information with</h2>
              <p>
                We do not sell personal information. We share it only with service
                providers that help us operate, and only as much as is needed:
              </p>
              <ul>
                <li>
                  <strong>Hosting and infrastructure providers</strong> who store the
                  website, form endpoint and email.
                </li>
                <li>
                  <strong>Google</strong> for analytics and advertising measurement,
                  where consent is given.
                </li>
                <li>
                  <strong>Professional advisers</strong> such as accountants or legal
                  counsel, where necessary.
                </li>
                <li>
                  <strong>Authorities</strong> where disclosure is required by law or
                  necessary to protect rights and safety.
                </li>
              </ul>
              <p>
                Project collaborators may access information only when needed to
                deliver work you have commissioned, under confidentiality
                expectations.
              </p>

              <h2>7. International transfers</h2>
              <p>
                We are based in Pakistan and work with clients and providers in
                several countries. Information may therefore be processed outside
                your country. Where we transfer personal data from the UK or EU, we
                take reasonable steps to ensure appropriate safeguards are in place,
                such as standard contractual clauses offered by providers.
              </p>

              <h2>8. How long we keep information</h2>
              <p>
                Enquiries that do not become projects are normally kept for up to 24
                months so we can pick up the conversation. Project and financial
                records are kept for as long as needed to deliver the work and meet
                legal obligations, typically up to six years after the end of a
                project. Analytics data is retained according to the settings of the
                analytics provider. We delete or anonymise information when it is no
                longer needed.
              </p>

              <h2>9. How we protect information</h2>
              <p>
                We use HTTPS across the site, restrict access to enquiry data to team
                members who need it, and apply reasonable technical and organisational
                measures. No method of transmission or storage is completely secure,
                so we cannot guarantee absolute security. If a breach is likely to
                affect your rights, we will notify you and any relevant authority as
                required.
              </p>

              <h2>10. Your rights</h2>
              <p>
                Depending on where you live, you may have the right to:
              </p>
              <ul>
                <li>Access the personal information we hold about you.</li>
                <li>Ask us to correct inaccurate or incomplete information.</li>
                <li>Ask us to delete information, subject to legal obligations.</li>
                <li>Object to or restrict certain processing.</li>
                <li>Request a portable copy of information you provided.</li>
                <li>Withdraw consent for analytics or marketing at any time.</li>
                <li>Complain to a data protection authority in your country.</li>
              </ul>
              <p>
                To exercise a right, email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a>. We may need to
                verify your identity before acting. We aim to respond within 30 days.
              </p>

              <h2>11. Marketing communications</h2>
              <p>
                We do not add enquirers to a marketing list without a clear
                opt-in. If we send relevant updates, every message includes an
                unsubscribe route. Transactional messages about active projects are
                not marketing and may still be sent.
              </p>

              <h2>12. Children</h2>
              <p>
                Our services are intended for businesses. The website is not directed
                at children, and we do not knowingly collect personal information from
                children. If you believe a child has submitted information, contact us
                and we will delete it.
              </p>

              <h2>13. Third-party links</h2>
              <p>
                The site may link to third-party websites, tools or resources. Their
                privacy practices are their own responsibility. Review their policies
                before submitting information to them.
              </p>

              <h2>14. Changes to this policy</h2>
              <p>
                We may update this policy to reflect changes in our practices or the
                law. The &quot;last updated&quot; date at the top of this page will
                change. Material changes will be signposted where practical.
              </p>

              <h2>15. Contact</h2>
              <p>
                Questions about this policy or your information? Email{" "}
                <a href={`mailto:${site.email}`}>{site.email}</a> or use the{" "}
                <Link href="/contact/">contact page</Link>. You can also write to us
                at {site.address.city}, {site.address.countryName}. Our full postal
                address will be published when finalised.
              </p>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6 lg:sticky lg:top-28">
              <p className="eyebrow text-gold-dark">Related</p>
              <ul className="mt-5 space-y-2.5">
                {[
                  { label: "Cookie policy", href: "/cookie-policy/" },
                  { label: "Terms of use", href: "/terms/" },
                  { label: "Contact us", href: "/contact/" },
                  { label: "FAQ", href: "/faq/" },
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
                This policy is provided for transparency. It is not legal advice. If
                your organisation needs a contract-specific data processing agreement,
                ask us.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
