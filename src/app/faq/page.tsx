import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { CTABand } from "@/components/sections/CTABand";
import { generalFaqs, pricingFaqs } from "@/data/faqs";
import { serviceSlugs, getService } from "@/data/services";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions | 360 Business Consultants",
  description:
    "Answers about working with 360 Business Consultants — process, pricing, timelines, ownership, measurement, data handling and support after launch.",
  path: "/faq/",
  image: "/og/faq.png",
  imageAlt: "Frequently asked questions about 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "FAQ", href: "/faq/" },
];

const processFaqs = [
  {
    q: "How long does a typical project take?",
    a: "A focused marketing website usually takes two to six weeks. AI agents take two to four weeks. Custom software and larger platforms are delivered in phases over a longer period. The biggest variables are scope, content readiness and how quickly feedback is returned.",
  },
  {
    q: "What do you need from us to start?",
    a: "A clear description of the business and the problem, any existing brand assets, access to current accounts where relevant, and a decision-maker who can review and approve work. You do not need a finished brief — that is part of the conversation.",
  },
  {
    q: "Do you work with our existing team?",
    a: "Yes. We can lead delivery, own a specific workstream or support an internal team with design, development, SEO or campaigns. Responsibilities and communication rhythms are agreed in writing at the start.",
  },
  {
    q: "How do you communicate during a project?",
    a: "A shared document or project board, scheduled calls at key stages and written summaries after decisions. We prefer regular short updates over long silences. For international clients, time-zone-friendly calls are planned in advance.",
  },
  {
    q: "What happens if the scope changes?",
    a: "We discuss the impact and quote any additional work before it is built. You approve or decline. The original scope stays intact, so there are no surprise invoices at the end.",
  },
];

const services = serviceSlugs
  .map((slug) => getService(slug))
  .filter((service): service is NonNullable<typeof service> => Boolean(service));

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Straight answers, before you commit."
        description="Everything business owners ask us most often, grouped so you can find what matters. If your question is not here, ask directly — we would rather answer than guess."
        crumbs={crumbs}
      />

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-gold-dark">On this page</p>
              <nav aria-label="FAQ sections" className="mt-5 space-y-1.5">
                {[
                  { href: "#working-with-us", label: "Working with us" },
                  { href: "#process", label: "Process & timelines" },
                  { href: "#pricing", label: "Pricing & payments" },
                  { href: "#service-questions", label: "Service questions" },
                ].map((item, index) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-baseline gap-3 border-t border-sand py-2 text-[0.9rem] text-navy transition-colors first:border-0 hover:text-gold-dark"
                  >
                    <span className="font-mono text-[0.64rem] text-gold-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                ))}
              </nav>
              <Link
                href="/contact/"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-[0.8rem] font-medium text-cream transition-colors hover:bg-gold hover:text-white"
              >
                Ask your question
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="space-y-14 lg:col-span-8">
            <section id="working-with-us" className="scroll-mt-28">
              <h2 className="font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] tracking-[-0.03em] text-navy">
                Working with us
              </h2>
              <div className="mt-5">
                <FAQAccordion faqs={generalFaqs.slice(0, 6)} />
              </div>
            </section>

            <section id="process" className="scroll-mt-28">
              <h2 className="font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] tracking-[-0.03em] text-navy">
                Process & timelines
              </h2>
              <div className="mt-5">
                <FAQAccordion faqs={processFaqs} />
              </div>
            </section>

            <section id="pricing" className="scroll-mt-28">
              <h2 className="font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] tracking-[-0.03em] text-navy">
                Pricing & payments
              </h2>
              <div className="mt-5">
                <FAQAccordion faqs={pricingFaqs} />
              </div>
            </section>

            <section id="service-questions" className="scroll-mt-28">
              <h2 className="font-serif text-[clamp(1.7rem,2.8vw,2.3rem)] tracking-[-0.03em] text-navy">
                Service questions
              </h2>
              <div className="mt-5">
                <FAQAccordion faqs={generalFaqs.slice(6)} />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}/`}
                    className="rounded-full border border-sand bg-white/50 px-3.5 py-1.5 text-[0.76rem] text-navy transition-colors hover:border-gold hover:text-gold-dark"
                  >
                    {service.navTitle}
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Still unsure?"
        title="Ask us the awkward question."
        description="If something is unclear about scope, cost or whether we can help, ask. An honest answer now saves time for both of us."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema([...generalFaqs, ...pricingFaqs, ...processFaqs])} />
    </>
  );
}
