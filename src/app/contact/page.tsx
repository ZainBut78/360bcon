import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/motion/Reveal";
import { site, whatsappLink } from "@/config/site";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us | 360 Business Consultants",
  description:
    "Tell us about your project and get a clear response. Contact 360 Business Consultants by form, email, phone or WhatsApp — based in Islamabad, serving Pakistan, the UK and UAE.",
  path: "/contact/",
  image: "/og/contact.png",
  imageAlt: "Contact 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Contact", href: "/contact/" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you are trying to build."
        description="Share the goal, the problem and any deadline. We will reply with a clear view of what we can do, what it takes and whether we are the right fit."
        crumbs={crumbs}
      />

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold-dark">Direct channels</p>
              <h2 className="mt-5 font-serif text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.1] tracking-[-0.03em] text-navy">
                Prefer to skip the form?
              </h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
                Email, call or send a WhatsApp message. If you already have a
                brief, a document or a link to your current site, include it — it
                makes the first reply more useful.
              </p>

              <div className="mt-8 space-y-4 text-[0.9rem]">
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-3 rounded-xl border border-sand bg-white/50 p-4 text-ink transition-colors hover:border-gold"
                >
                  <Mail size={17} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      Email
                    </span>
                    <span className="mt-1 block break-all font-medium">{site.email}</span>
                  </span>
                </a>
                <a
                  href={`tel:${site.phone}`}
                  className="flex items-start gap-3 rounded-xl border border-sand bg-white/50 p-4 text-ink transition-colors hover:border-gold"
                >
                  <Phone size={17} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      Phone
                    </span>
                    <span className="mt-1 block font-medium">{site.phoneDisplay}</span>
                  </span>
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-sand bg-white/50 p-4 text-ink transition-colors hover:border-gold"
                >
                  <MessageCircle
                    size={17}
                    className="mt-0.5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      WhatsApp
                    </span>
                    <span className="mt-1 block font-medium">{site.whatsappDisplay}</span>
                  </span>
                </a>
                <p className="flex items-start gap-3 rounded-xl border border-sand bg-white/50 p-4 text-ink">
                  <MapPin size={17} className="mt-0.5 shrink-0 text-gold-dark" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-muted">
                      Based in
                    </span>
                    <span className="mt-1 block font-medium">
                      {site.address.city}, {site.address.countryName}
                    </span>
                    <span className="mt-1 block text-[0.76rem] text-muted">
                      Full office address to be published when finalised.
                    </span>
                  </span>
                </p>
              </div>

              <div className="mt-8 rounded-xl border border-sand bg-cream-deep p-5">
                <p className="text-[0.84rem] leading-relaxed text-muted">
                  We typically reply within one business day. For urgent matters,
                  WhatsApp is the fastest route.
                </p>
              </div>

              <p className="mt-6 text-[0.84rem] leading-relaxed text-muted">
                Looking for something specific?{" "}
                <Link
                  href="/pricing/"
                  className="font-medium text-navy underline decoration-gold underline-offset-2"
                >
                  See pricing
                </Link>{" "}
                or{" "}
                <Link
                  href="/services/"
                  className="font-medium text-navy underline decoration-gold underline-offset-2"
                >
                  browse services
                </Link>
                .
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="rounded-2xl border border-sand bg-cream-deep p-5 sm:p-8">
                <h2 className="font-serif text-[1.5rem] text-navy">Project enquiry</h2>
                <p className="mt-1.5 text-[0.84rem] text-muted">
                  Fields marked * are required. No obligation, no pressure.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold-dark">Before you write</p>
            <h2 className="mt-5 font-serif text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.03em] text-navy">
              A few answers that may save you a message.
            </h2>
            <Link
              href="/faq/"
              className="link-underline mt-6 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
            >
              All FAQs
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={generalFaqs.slice(0, 6)} />
          </div>
        </div>
      </section>

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(generalFaqs.slice(0, 6))} />
    </>
  );
}
