import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Digital Services & Solutions | 360 Business Consultants",
  description:
    "Explore our services: website development, AI agents, custom software, SEO, Google Ads, social media marketing, branding and business consulting.",
  path: "/services/",
  image: "/og/services.png",
  imageAlt: "Services from 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services/" },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Eight disciplines. One connected digital strategy."
        description="Start with the problem, not the deliverable. We bring in the right mix of strategy, design, technology and marketing — and keep them pointed at the same goal."
        crumbs={crumbs}
      >
        <Button href="/contact/" variant="primary" size="md" arrow>
          Discuss your project
        </Button>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.24)}>
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-[0.88rem] leading-relaxed text-muted">
            Not sure which service you need? That is normal. Most engagements
            start with a short conversation about the business problem, and the
            right scope becomes clear from there.
          </p>
        </div>
      </section>

      <ProcessSection light />

      <CTABand
        eyebrow="Next step"
        title="Tell us what is not working. We will map the right combination."
        description="A website, an automation, a campaign or a full programme — the scope should follow the business need, not our service list."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
