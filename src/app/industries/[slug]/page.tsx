import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { getIndustry, industrySlugs, industries } from "@/data/industries";
import { getService, services } from "@/data/services";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return industrySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  return buildMetadata({
    title: industry.metaTitle,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}/`,
    image: "/og/industries.png",
    imageAlt: `${industry.title} — 360 Business Consultants`,
  });
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const index = industries.findIndex((item) => item.slug === industry.slug);
  const number = String(index + 1).padStart(2, "0");
  const recommendedServices = industry.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Industries", href: "/industries/" },
    { name: industry.title, href: `/industries/${industry.slug}/` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Industry ${number} — ${industry.title}`}
        title={industry.h1}
        description={industry.summary}
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Discuss your business
        </Button>
      </PageHero>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-gold-dark">The context</p>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-ink/80">
              {industry.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6">
              <h2 className="font-serif text-[1.25rem] text-navy">
                Problems we hear most often
              </h2>
              <ul className="mt-4 space-y-4">
                {industry.problems.map((problem) => (
                  <li key={problem.title} className="border-t border-sand pt-3 first:border-0 first:pt-0">
                    <h3 className="text-[0.9rem] font-semibold text-ink">{problem.title}</h3>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">
                      {problem.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we build"
            title="The features that matter in this industry."
            description="Selected from real project patterns — not a generic feature list applied to every client."
            light
          />
          <div className="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {industry.features.map((feature, featureIndex) => (
              <Reveal key={feature.title} delay={Math.min(featureIndex * 0.04, 0.2)}>
                <div className="border-t border-cream/15 py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.64rem] text-gold-soft">
                      {String(featureIndex + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-[1.08rem] text-cream">{feature.title}</h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-[0.85rem] leading-relaxed text-cream/70">
                    {feature.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Recommended services"
              title="The work that usually moves the needle here."
            />
            <Link
              href="/services/"
              className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
            >
              All services
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recommendedServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={services.findIndex((item) => item.slug === service.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQs"
              title={`${industry.title} questions, answered.`}
              description="Practical questions we hear from business owners in this sector."
            />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={industry.faqs} />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Industry fit"
        title={`Building for ${industry.title.toLowerCase()}? Let's make it specific.`}
        description="Tell us about your customers, operation and current bottlenecks. We will suggest the smallest useful change with the biggest effect."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(industry.faqs)} />
    </>
  );
}
