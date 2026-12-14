import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { getLocation, locationSlugs } from "@/data/locations";
import { getService, services } from "@/data/services";
import { getIndustry } from "@/data/industries";
import { Button } from "@/components/ui/Button";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locationSlugs.map((city) => ({ city }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) return {};

  return buildMetadata({
    title: location.metaTitle,
    description: location.metaDescription,
    path: `/locations/${location.slug}/`,
    image: "/og/locations.png",
    imageAlt: `Digital agency in ${location.city} — 360 Business Consultants`,
  });
}

export default async function LocationDetailPage({ params }: Props) {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) notFound();

  const localServices = location.services
    .map((serviceSlug) => getService(serviceSlug))
    .filter((service): service is NonNullable<typeof service> => Boolean(service));
  const localIndustries = location.industries
    .map((industrySlug) => getIndustry(industrySlug))
    .filter((industry): industry is NonNullable<typeof industry> => Boolean(industry));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Locations", href: "/locations/" },
    { name: location.city, href: `/locations/${location.slug}/` },
  ];

  return (
    <>
      <PageHero
        eyebrow={`${location.city} — ${location.province}`}
        title={location.h1}
        description={location.summary}
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Talk to our team
        </Button>
      </PageHero>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="eyebrow text-gold-dark">The local picture</p>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-ink/80">
              {location.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-sand bg-cream-deep p-6">
              <h2 className="flex items-center gap-2 font-serif text-[1.2rem] text-navy">
                <MapPin size={18} className="text-gold-dark" aria-hidden="true" />
                Areas we serve
              </h2>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {location.areas.map((area) => (
                  <li key={area} className="text-[0.82rem] text-muted">
                    {area}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-sand pt-4">
                <p className="text-[0.8rem] leading-relaxed text-muted">
                  Serving businesses across {location.city} and the wider region.
                  Remote delivery available worldwide.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Services in the city"
              title={`What we do for ${location.city} businesses.`}
              description="The same team and standards, applied to the local market and its customers."
            />
            <Link
              href="/services/"
              className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
            >
              All services
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localServices.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={services.findIndex((item) => item.slug === service.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Industry fit"
            title={`Sectors we work with most in ${location.city}.`}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {localIndustries.map((industry) => (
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
              title={`Working with us in ${location.city}.`}
              description="A few practical questions from businesses in the area."
            />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={location.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-cream py-12">
        <div className="container-x flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-sand pt-8">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-dark">
            Nearby locations
          </span>
          {location.nearby.map((nearbySlug) => {
            const nearby = getLocation(nearbySlug);
            if (!nearby) return null;
            return (
              <Link
                key={nearby.slug}
                href={`/locations/${nearby.slug}/`}
                className="link-underline text-[0.86rem] text-navy hover:text-gold-dark"
              >
                {nearby.city}
              </Link>
            );
          })}
        </div>
      </section>

      <CTABand
        eyebrow={`${location.city} businesses`}
        title="Start with a conversation about your market."
        description="We will look at your customers, competitors and current digital presence, then suggest a practical next step."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(location.faqs)} />
      <Reveal>
        <span className="sr-only">
          {location.city} digital services by 360 Business Consultants.
        </span>
      </Reveal>
    </>
  );
}
