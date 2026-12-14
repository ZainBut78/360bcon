export const site = {
  name: "360 Business Consultants",
  shortName: "360BC",
  url: "https://360bcon.com",
  tagline: "Your Business. Our Solutions. One Vision.",
  description:
    "Creative technology and business consultancy in Pakistan — website development, AI agents & automation, custom software, SEO, Google Ads and digital marketing for businesses in Pakistan, UK and UAE.",
  email: "360bconsultants@gmail.com",
  whatsapp: "+923315071714",
  whatsappDisplay: "+92 331 5071714",
  phone: "+923315071714",
  phoneDisplay: "+92 331 5071714",
  address: {
    street: "TODO",
    city: "Islamabad",
    region: "Islamabad Capital Territory",
    postalCode: "TODO",
    country: "PK",
    countryName: "Pakistan",
  },
  geo: {
    lat: "TODO",
    lng: "TODO",
  },
  regions: ["Pakistan", "United Kingdom", "UAE", "South Asia"],
  founder: "Syed Sarim",
  teamLead: "Zain Butt",
  social: {
    linkedin: "https://www.linkedin.com/in/syed-sarim-126202312",
    facebook: "TODO",
    instagram: "TODO",
  },
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "G-XXXXXXX",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-XXXXXXX",
  googleAdsId: process.env.NEXT_PUBLIC_AW_ID ?? "AW-XXXXXXXXX",
  foundingDate: "TODO",
  priceRange: "PKR 70,000+",
} as const;

export function isPlaceholder(value: string): boolean {
  return value.trim() === "" || value.includes("TODO") || value.includes("XXXX");
}

export function whatsappLink(
  message = "Hello 360 Business Consultants, I would like to discuss a project.",
): string {
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}

export const mainNav = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Industries", href: "/industries/" },
  { label: "Locations", href: "/locations/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
] as const;
