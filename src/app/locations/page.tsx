import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { locations } from "@/data/locations";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

export const metadata: Metadata = buildMetadata({
  title: "Locations & Service Areas | 360 Business Consultants",
  description:
    "We work with businesses in Islamabad, Rawalpindi, Lahore and Karachi, plus clients across Pakistan, the UK, the UAE and South Asia.",
  path: "/locations/",
  image: "/og/locations.png",
  imageAlt: "360 Business Consultants locations across Pakistan",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Locations", href: "/locations/" },
];

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Local understanding. International standards."
        description="We are based in Islamabad and work with businesses across Pakistan's main commercial cities, alongside clients in the UK and UAE. Local context matters — the customers, competitors and buying habits are different in every city."
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Talk to our team
        </Button>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2">
            {locations.map((location, index) => (
              <Reveal key={location.slug} delay={index * 0.05}>
                <article className="card-lift group flex h-full flex-col rounded-2xl border border-sand bg-white/55 p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                      <MapPin size={14} aria-hidden="true" />
                      {location.province}
                    </span>
                    <span className="font-serif text-sm text-muted/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h2 className="mt-8 font-serif text-[1.8rem] leading-tight text-navy">
                    {location.city}
                  </h2>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-muted">
                    {location.summary}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {location.areas.slice(0, 5).map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-sand px-2.5 py-1 text-[0.68rem] text-muted"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/locations/${location.slug}/`}
                    className="mt-auto flex items-center gap-1.5 pt-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors group-hover:text-navy"
                  >
                    {location.city} services
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-5 rounded-2xl border border-sand bg-cream-deep p-6 sm:grid-cols-3 sm:p-8">
            {[
              {
                title: "Remote-first delivery",
                text: "Most work happens through scheduled calls, shared documents and a staging site, regardless of city.",
              },
              {
                title: "Local meetings when useful",
                text: "For Islamabad and Rawalpindi projects, we can meet in person at key stages. Other cities are handled remotely.",
              },
              {
                title: "International clients",
                text: "We work with UK and UAE businesses across time zones with clear review points and written updates.",
              },
            ].map((item) => (
              <div key={item.title}>
                <h2 className="font-serif text-[1.1rem] text-navy">{item.title}</h2>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Wherever you are"
        title="Local knowledge, without being limited by geography."
        description="Tell us where your customers are. We will build the presence, campaigns and systems around that market."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
