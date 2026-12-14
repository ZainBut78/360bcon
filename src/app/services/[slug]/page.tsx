import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTABand } from "@/components/sections/CTABand";
import { getService, serviceSlugs, services } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}/`,
    image: "/og/services.png",
    imageAlt: `${service.title} — 360 Business Consultants`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const index = services.findIndex((item) => item.slug === service.slug);
  const number = String(index + 1).padStart(2, "0");
  const relatedIndustries = service.industries
    .map((industrySlug) => getIndustry(industrySlug))
    .filter((industry): industry is NonNullable<typeof industry> => Boolean(industry));
  const relatedServices = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services/" },
    { name: service.title, href: `/services/${service.slug}/` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Service ${number} — ${service.navTitle}`}
        title={service.h1}
        description={service.summary}
        crumbs={crumbs}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact/" variant="primary" size="md" arrow>
            Discuss this service
          </Button>
          <Button href="/pricing/" variant="ghost" size="md">
            See pricing
          </Button>
        </div>
      </PageHero>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold-dark">What this means for you</p>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-ink/80">
              {service.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6">
              <h2 className="font-serif text-[1.15rem] text-navy">Who this is for</h2>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">
                Businesses that want a clear, accountable result — not a list of
                deliverables with no owner.
              </p>
              <ul className="mt-4 space-y-2">
                {relatedIndustries.slice(0, 5).map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}/`}
                      className="inline-flex items-center gap-1.5 text-[0.84rem] text-navy transition-colors hover:text-gold-dark"
                    >
                      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
                      {industry.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-sand pt-4">
                <p className="text-[0.78rem] leading-relaxed text-muted">
                  Prefer to talk it through?{" "}
                  <Link
                    href="/contact/"
                    className="font-medium text-navy underline decoration-gold underline-offset-2"
                  >
                    Send us a message
                  </Link>
                  .
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What's included"
            title="The work behind a proper result."
            description="Scope is adjusted to your project, but these are the building blocks we bring to an engagement."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.includes.map((item, itemIndex) => (
              <Reveal key={item.title} delay={Math.min(itemIndex * 0.03, 0.18)}>
                <article className="h-full rounded-xl border border-sand bg-cream p-5">
                  <span className="font-serif text-[0.8rem] text-gold-dark">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-serif text-[1.08rem] leading-snug text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection compact />

      <section className="bg-navy py-20 text-cream lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Why it matters"
              title="The outcome you should expect."
              light
            />
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {service.benefits.map((benefit, benefitIndex) => (
                <Reveal key={benefit.title} delay={Math.min(benefitIndex * 0.05, 0.2)}>
                  <div className="border-t border-cream/15 pt-4">
                    <h3 className="font-serif text-[1.1rem] text-cream">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-cream/55">
                      {benefit.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-sand bg-cream py-12">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-dark">
              {service.stackLabel}
            </h2>
          </div>
          <div className="lg:col-span-9">
            <ul className="flex flex-wrap gap-2.5">
              {service.tech.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-sand bg-white/60 px-4 py-1.5 text-[0.8rem] text-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Industry fit"
              title="Where this service makes the biggest difference."
            />
            <Link
              href="/industries/"
              className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
            >
              All industries
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedIndustries.map((industry) => (
              <IndustryCard key={industry.slug} industry={industry} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQs"
              title={`${service.title} questions, answered.`}
              description="The questions business owners ask us most often about this service."
            />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Related services"
            title="Often paired with this work."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {relatedServices.map((related) => (
              <ServiceCard
                key={related.slug}
                service={related}
                index={services.findIndex((item) => item.slug === related.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Start here"
        title={`Ready to talk about ${service.title.toLowerCase()}?`}
        description="Send a short brief and we will respond with the right questions, a suggested scope and an honest view of what it will take."
      />

      <JsonLd
        data={serviceSchema({
          name: service.title,
          description: service.metaDescription,
          path: `/services/${service.slug}/`,
          serviceType: service.navTitle,
        })}
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(service.faqs)} />
    </>
  );
}
