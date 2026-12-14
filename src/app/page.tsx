import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/schema";
import { homeFaqs } from "@/data/faqs";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/sections/Hero";
import { Statement } from "@/components/sections/Statement";
import { StatsRow } from "@/components/sections/StatsRow";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { DifferenceSection } from "@/components/sections/DifferenceSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { AIFeaturesSection } from "@/components/sections/AIFeaturesSection";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { PortfolioTeaser } from "@/components/sections/PortfolioTeaser";
import { PricingTeaser } from "@/components/sections/PricingTeaser";
import { FAQSection } from "@/components/sections/FAQSection";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = buildMetadata({
  title: "Digital Growth & AI Agency in Pakistan | 360BC",
  description:
    "Websites, AI agents, software, SEO and Google Ads for businesses in Pakistan, the UK and UAE — one team for complete digital growth.",
  path: "/",
  image: "/og/home.png",
  imageAlt: "360 Business Consultants — websites, AI and digital growth",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <StatsRow />
      <ServicesSection />
      <DifferenceSection />
      <IndustriesSection />
      <AIFeaturesSection />
      <TechMarquee />
      <ProcessSection />
      <PortfolioTeaser />
      <PricingTeaser />
      <FAQSection />
      <LatestPosts />
      <ContactSection />
      <JsonLd data={faqSchema(homeFaqs)} />
    </>
  );
}
