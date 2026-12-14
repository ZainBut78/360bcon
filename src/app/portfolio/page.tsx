import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { caseStudies } from "@/data/portfolio";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio & Case Studies | 360 Business Consultants",
  description:
    "Selected projects and case studies from 360 Business Consultants. We publish real work with permission — no invented clients, ratings or statistics.",
  path: "/portfolio/",
  image: "/og/portfolio.png",
  imageAlt: "Portfolio from 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio/" },
];

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work we can show and stand behind."
        description="We only publish projects when we have permission and outcomes we can verify. Until then, this page stays honest rather than padded with stock imagery and invented names."
        crumbs={crumbs}
      />

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          {caseStudies.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {caseStudies.map((study) => (
                <CaseStudyCard key={study.slug} study={study} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-sand bg-cream-deep p-8 sm:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="eyebrow text-gold-dark">Case studies coming soon</p>
                  <h2 className="mt-5 max-w-xl font-serif text-[clamp(1.9rem,3.2vw,2.7rem)] leading-[1.1] tracking-[-0.03em] text-navy">
                    Real projects are being prepared for publication.
                  </h2>
                  <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-muted">
                    We are documenting recent work with client permission, including
                    the brief, what was built and what changed. In the meantime,
                    ask us directly — we are happy to walk you through relevant
                    experience on a call.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href="/contact/"
                      className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-[0.85rem] font-medium text-cream transition-colors hover:bg-gold hover:text-white"
                    >
                      Talk to our team
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/services/"
                      className="inline-flex items-center gap-2 rounded-full border border-navy/25 px-6 py-3 text-[0.85rem] font-medium text-navy transition-colors hover:border-navy"
                    >
                      Explore services
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-xl border border-gold/20 bg-navy p-8">
                    <div
                      aria-hidden="true"
                      className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-gold/30"
                    />
                    <p className="font-serif text-[1.4rem] leading-snug text-cream">
                      “What would a useful case study need to prove?”
                    </p>
                    <ul className="mt-5 space-y-3 text-[0.84rem] text-cream/60">
                      <li>— The real business problem</li>
                      <li>— The work actually delivered</li>
                      <li>— Measurable, verifiable change</li>
                      <li>— Client approval to publish</li>
                    </ul>
                    <p className="mt-6 border-t border-cream/15 pt-4 text-[0.76rem] text-cream/65">
                      That is the standard we hold ourselves to.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="See relevant work"
        title="Ask us about experience in your sector."
        description="We can talk through relevant projects, the decisions behind them and what we would do differently for your business."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
