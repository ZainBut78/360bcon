import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { pricingPackages, pricingNotes } from "@/data/pricing";
import { pricingFaqs } from "@/data/faqs";

export const metadata: Metadata = buildMetadata({
  title: "Pricing & Packages | 360 Business Consultants",
  description:
    "Website packages from PKR 70,000+, with Premium and Enterprise scoped to your needs. Transparent pricing, written scope and no hidden extras.",
  path: "/pricing/",
  image: "/og/pricing.png",
  imageAlt: "Pricing and packages from 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Pricing", href: "/pricing/" },
];

const costFactors = [
  {
    title: "Scope and page count",
    text: "A focused five-page site is a different project from a 40-page platform with many templates and content types.",
  },
  {
    title: "Features and integrations",
    text: "E-commerce, booking, payments, CRM connections and customer portals add design, development and testing work.",
  },
  {
    title: "Content readiness",
    text: "If copy and images are ready, we move faster. If not, content strategy, writing and photography can be included.",
  },
  {
    title: "Ongoing investment",
    text: "SEO, ads and support are monthly commitments. We separate them from the build so you can scale up or pause.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear starting points. Honest scoping. No surprises."
        description="We publish the starting point for a focused website and scope everything else properly. A fixed written proposal follows discovery, so you know what is included before work begins."
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Request a quote
        </Button>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x grid gap-5 lg:grid-cols-3">
          {pricingPackages.map((pkg, index) => {
            const dark = pkg.popular;
            return (
              <Reveal key={pkg.name} delay={index * 0.06} className="h-full">
                <article
                  className={
                    dark
                      ? "relative flex h-full flex-col rounded-2xl border border-navy bg-navy p-7 text-cream shadow-lift"
                      : "relative flex h-full flex-col rounded-2xl border border-sand bg-white/60 p-7"
                  }
                >
                  {dark ? (
                    <span className="absolute right-5 top-5 rounded-full bg-gold px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white">
                      Most popular
                    </span>
                  ) : null}
                  <h2 className="font-serif text-[1.5rem] text-inherit">{pkg.name}</h2>
                  <p className="mt-5 font-serif text-[2.1rem] leading-none tracking-[-0.03em] text-gold-soft">
                    {pkg.price}
                  </p>
                  <p
                    className={
                      dark
                        ? "mt-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-cream/65"
                        : "mt-1.5 text-[0.7rem] uppercase tracking-[0.14em] text-muted"
                    }
                  >
                    {pkg.priceNote}
                  </p>
                  <p
                    className={
                      dark
                        ? "mt-4 text-[0.9rem] leading-relaxed text-cream/60"
                        : "mt-4 text-[0.9rem] leading-relaxed text-muted"
                    }
                  >
                    {pkg.description}
                  </p>
                  <ul className="mt-7 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className={
                          dark
                            ? "flex items-start gap-2.5 text-[0.86rem] text-cream/75"
                            : "flex items-start gap-2.5 text-[0.86rem] text-ink/80"
                        }
                      >
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-gold"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <Button
                      href="/contact/"
                      variant={dark ? "light" : "outline"}
                      size="md"
                      className="w-full"
                      arrow
                    >
                      {pkg.cta}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="container-x mt-8 space-y-2">
          {pricingNotes.map((note) => (
            <p key={note} className="text-[0.8rem] leading-relaxed text-muted">
              {note}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How quotes work"
            title="What actually changes the price."
            description="We would rather explain the variables than hide behind a vague range."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {costFactors.map((factor, index) => (
              <Reveal key={factor.title} delay={index * 0.04}>
                <div className="h-full border-t border-sand pt-4">
                  <span className="font-serif text-sm text-gold-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-[1.1rem] text-navy">{factor.title}</h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">
                    {factor.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Pricing FAQs"
              title="The money questions, answered."
              description="If something is still unclear, ask before you commit. A good proposal should be easy to understand."
            />
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion faqs={pricingFaqs} />
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Get a real number"
        title="Tell us the scope. We will give you a written quote."
        description="No pressure and no vague estimates. Share the project and we will respond with a clear scope, price and timeline."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(pricingFaqs)} />
    </>
  );
}
