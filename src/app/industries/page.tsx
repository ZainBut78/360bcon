import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve | 360 Business Consultants",
  description:
    "Digital solutions built around specific industries: corporate, e-commerce, restaurants, real estate, healthcare, education, hotels, interiors, manufacturing and SaaS.",
  path: "/industries/",
  image: "/og/industries.png",
  imageAlt: "Industries served by 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Industries", href: "/industries/" },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Digital systems built around how your industry actually sells."
        description="A restaurant menu, a property listing and an export RFQ are different problems. We start from the customer journey in your market, then choose the technology and marketing that fit."
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Talk about your industry
        </Button>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={Math.min(index * 0.03, 0.2)}>
                <IndustryCard industry={industry} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 max-w-3xl rounded-2xl border border-sand bg-cream-deep p-6">
            <h2 className="font-serif text-[1.3rem] text-navy">
              Not sure where your business fits?
            </h2>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-muted">
              The categories are a starting point, not a limitation. If your
              business has a specific buying process, tell us about it and we will
              design around that instead of forcing you into a template.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Industry experience"
        title="Tell us how your customers decide. We will build around that."
        description="Every industry has its own proof, objections and buying rhythm. A useful digital system reflects them."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
