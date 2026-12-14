import { site, isPlaceholder } from "@/config/site";
import { absoluteUrl, assetUrl } from "@/lib/utils";

type Crumb = { name: string; href: string };

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

export function organizationSchema() {
  const org: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService", "LocalBusiness"],
    "@id": orgId,
    name: site.name,
    alternateName: site.shortName,
    legalName: site.name,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: assetUrl("/brand/logo-512.png"),
      width: 512,
      height: 512,
    },
    image: assetUrl("/og/default.png"),
    description: site.description,
    slogan: site.tagline,
    email: site.email,
    telephone: site.phone,
    priceRange: site.priceRange,
    foundingDate: isPlaceholder(site.foundingDate) ? undefined : site.foundingDate,
    founder: {
      "@type": "Person",
      name: site.founder,
    },
    address: {
      "@type": "PostalAddress",
      ...(isPlaceholder(site.address.street) ? {} : { streetAddress: site.address.street }),
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      ...(isPlaceholder(site.address.postalCode)
        ? {}
        : { postalCode: site.address.postalCode }),
      addressCountry: site.address.country,
    },
    areaServed: site.regions.map((region) => ({
      "@type": "AdministrativeArea",
      name: region,
    })),
    sameAs: Object.values(site.social).filter((value) => !isPlaceholder(value)),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phone,
      availableLanguage: ["English", "Urdu"],
      areaServed: ["PK", "GB", "AE"],
    },
    knowsAbout: [
      "Website development",
      "AI agents and automation",
      "Custom software development",
      "Search engine optimisation",
      "Google Ads management",
      "Social media marketing",
      "Branding and design",
      "Business consulting",
    ],
  };

  // Remove undefined values so the JSON output stays clean.
  Object.keys(org).forEach((key) => org[key] === undefined && delete org[key]);
  return org;
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    description: site.description,
    publisher: { "@id": orgId },
    inLanguage: "en",
  };
}

export function siteGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema()],
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { "@id": orgId },
    areaServed: site.regions.map((region) => ({
      "@type": "AdministrativeArea",
      name: region,
    })),
    audience: {
      "@type": "BusinessAudience",
      name: "Small and medium-sized businesses, startups and established brands",
    },
  };
}

export function faqSchema(faqs: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function blogPostingSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  author: string;
  image: string;
  category: string;
  tags: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(input.path) },
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    author: { "@type": "Person", name: input.author },
    publisher: { "@id": orgId },
    image: {
      "@type": "ImageObject",
      url: assetUrl(input.image),
      width: 1200,
      height: 750,
    },
    articleSection: input.category,
    keywords: input.tags.join(", "),
    inLanguage: "en",
  };
}
