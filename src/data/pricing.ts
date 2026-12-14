export type PricingPackage = {
  name: string;
  price: string;
  priceNote: string;
  description: string;
  popular?: boolean;
  features: string[];
  cta: string;
};

export const pricingPackages: PricingPackage[] = [
  {
    name: "Starter",
    price: "PKR 70,000+",
    priceNote: "one-time build",
    description:
      "A focused, professionally designed website for a business that needs a credible online presence and a clear path to enquiries.",
    features: [
      "Up to 5 core pages",
      "Custom responsive design",
      "Mobile-first development",
      "Contact form and WhatsApp integration",
      "SEO foundations and sitemap",
      "Google Analytics setup",
      "Basic training and handover",
      "30 days of post-launch support",
    ],
    cta: "Start with Starter",
  },
  {
    name: "Premium",
    price: "Quoted by scope",
    priceNote: "most popular",
    description:
      "For businesses that need a larger, conversion-focused site with content management, deeper SEO and marketing integrations.",
    popular: true,
    features: [
      "Everything in Starter",
      "Larger page and section count",
      "CMS for blogs and pages",
      "Advanced SEO and schema",
      "E-commerce or booking where needed",
      "CRM, email and payment integrations",
      "Conversion tracking and reporting",
      "3 months of launch support",
    ],
    cta: "Request a Premium quote",
  },
  {
    name: "Enterprise",
    price: "Quoted by scope",
    priceNote: "custom systems",
    description:
      "For organisations that need custom software, AI automation, multiple portals or a coordinated long-term digital programme.",
    features: [
      "Everything in Premium",
      "Custom software or ERP/CRM modules",
      "AI agents and workflow automation",
      "Customer or staff portals",
      "Mobile applications",
      "Multi-location or multi-brand architecture",
      "Dedicated delivery team",
      "Ongoing support and improvement plan",
    ],
    cta: "Discuss an enterprise build",
  },
];

export const pricingNotes = [
  "Every proposal is based on a written scope, so you know what is included before work begins.",
  "Hosting, domains, ad spend and third-party software are paid directly to providers, keeping costs transparent.",
  "Prices shown are starting points, not a substitute for a proper quote. Scope changes are quoted before they are built.",
];
