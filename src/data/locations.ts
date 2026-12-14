import type { Faq } from "@/data/services";

export type Location = {
  slug: string;
  city: string;
  province: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  intro: string[];
  areas: string[];
  services: string[];
  industries: string[];
  faqs: Faq[];
  nearby: string[];
};

export const locations: Location[] = [
  {
    slug: "islamabad",
    city: "Islamabad",
    province: "Islamabad Capital Territory",
    h1: "Web Development & Digital Marketing Agency in Islamabad",
    metaTitle: "Digital Agency in Islamabad | 360 Business Consultants",
    metaDescription:
      "Web development, SEO, Google Ads and AI automation for Islamabad businesses — a local agency serving the capital's professional, property, education and health sectors.",
    summary:
      "Islamabad buyers are informed, comparison-driven and quick to judge credibility. We help businesses in the capital build a digital presence that matches the standard of the city: clear, professional and easy to act on.",
    intro: [
      "Islamabad's business landscape is shaped by government, embassies, development organisations, professional services and a growing technology sector. Buyers here are used to formal procurement, detailed proposals and well-presented information. A website that looks unfinished or cannot explain the firm's expertise creates doubt before a conversation begins.",
      "The city's commercial activity is spread across sectors and neighbourhoods — from Blue Area offices and F-series commercial markets to DHA, Bahria Town and the wider twin-city area. Businesses serving these areas need local search visibility, clear service pages and a fast mobile experience for people researching between meetings.",
      "Our work with Islamabad clients usually combines a credible website, technical and local SEO, and a straightforward lead process. For firms with operational complexity, we add CRM, portals or AI-assisted enquiry handling. When a project requires in-person discussions, we can meet in the capital and work with your team directly.",
    ],
    areas: ["Blue Area", "F-6", "F-7", "F-8", "F-10", "F-11", "DHA", "Bahria Town", "Gulberg Greens"],
    services: [
      "website-development",
      "seo-services",
      "google-ads-management",
      "ai-agents-automation",
      "custom-software-development",
      "branding-design",
    ],
    industries: [
      "corporate-business",
      "real-estate-construction",
      "healthcare-clinics",
      "education-institutes",
      "startups-saas",
    ],
    faqs: [
      {
        q: "Do you meet clients in Islamabad in person?",
        a: "Yes, for projects where an in-person workshop or review genuinely helps. Most of the work happens remotely with scheduled calls and shared documents. If you are in the capital or nearby Rawalpindi, we can arrange meetings during the discovery and design stages.",
      },
      {
        q: "How do you help Islamabad businesses compete online?",
        a: "We focus on the searches your buyers actually use, the credibility signals they check and the speed of your response. That usually means a clear website, local SEO for your service areas, accurate Google Business information and a follow-up process that does not let enquiries go cold.",
      },
      {
        q: "Can you work with government or donor-funded organisations?",
        a: "We can provide a written scope, deliverables, timeline and invoices suitable for formal procurement. Where additional vendor documentation is required, share the checklist and we will complete what applies to the engagement before work starts.",
      },
      {
        q: "Do you serve clients in Rawalpindi as well?",
        a: "Yes. Islamabad and Rawalpindi are treated as one practical service area for meetings and local campaigns. Location pages and targeting can be separated where the search behaviour and customer base differ.",
      },
    ],
    nearby: ["rawalpindi", "lahore", "karachi"],
  },
  {
    slug: "rawalpindi",
    city: "Rawalpindi",
    province: "Punjab",
    h1: "Web Design & Digital Marketing Agency in Rawalpindi",
    metaTitle: "Digital Agency in Rawalpindi | 360 Business Consultants",
    metaDescription:
      "Website design, local SEO and digital marketing for Rawalpindi businesses — practical digital systems for traders, clinics, schools, restaurants and property firms.",
    summary:
      "Rawalpindi is a city of practical businesses: traders, family firms, clinics, schools, restaurants and property dealers. We build digital systems that respect tight margins and turn online interest into real, trackable enquiries.",
    intro: [
      "Rawalpindi's commercial energy runs through wholesale and retail trade, transport, light manufacturing and a dense network of service businesses. Many are long-established family operations with loyal offline customers. The opportunity online is not to imitate a multinational brand; it is to be findable, credible and easy to contact when a customer searches for a product or service nearby.",
      "Competition from Islamabad is only a short drive away, and customers compare across the twin cities. That makes transparent pricing, clear service information and fast response more important than flashy design. A focused website with strong local search coverage often produces better results than an expensive brochure site nobody maintains.",
      "We work with Rawalpindi businesses on websites, Google Business Profiles, local SEO, WhatsApp automation and practical lead tracking. The aim is to make digital investment measurable: more calls, more directions, more quote requests and a clear record of where they came from.",
    ],
    areas: ["Saddar", "Raja Bazaar", "Satellite Town", "Bahria Town", "DHA", "Chaklala", "Adiala Road", "Peshawar Road"],
    services: [
      "website-development",
      "seo-services",
      "social-media-marketing",
      "ai-agents-automation",
      "google-ads-management",
      "branding-design",
    ],
    industries: [
      "restaurants-food",
      "healthcare-clinics",
      "education-institutes",
      "real-estate-construction",
      "interiors-flooring-retail",
      "manufacturing-export",
    ],
    faqs: [
      {
        q: "What kind of website suits a Rawalpindi small business?",
        a: "Usually a focused site with clear services, genuine photos, location and hours, and strong WhatsApp and call buttons. It does not need dozens of pages. It needs to answer the questions a nearby customer asks before deciding to visit or call.",
      },
      {
        q: "Can you help my business appear in local map searches?",
        a: "Yes. We optimise the Google Business Profile, keep name, address and phone details consistent, build useful location content and support review collection. For businesses with multiple branches, each location is handled separately.",
      },
      {
        q: "Do you work with family-run businesses?",
        a: "Yes, and we adapt to how decisions are actually made. We explain technical choices in plain language, agree a realistic scope and avoid locking you into systems your team cannot operate. Practical ownership matters more than sophisticated features nobody uses.",
      },
      {
        q: "Can we start small and expand later?",
        a: "Yes. Many projects begin with a core website and local visibility, then add booking, ordering, automation or advertising once enquiries are consistent. A phased approach keeps early spending controlled and lets real results guide the next step.",
      },
    ],
    nearby: ["islamabad", "lahore", "karachi"],
  },
  {
    slug: "lahore",
    city: "Lahore",
    province: "Punjab",
    h1: "Digital Agency for Web Development & Marketing in Lahore",
    metaTitle: "Digital Agency in Lahore | 360 Business Consultants",
    metaDescription:
      "Web development, e-commerce, SEO and paid media for Lahore businesses — from retail and food brands to education, healthcare and property companies.",
    summary:
      "Lahore is a crowded, fast-moving consumer market where brand presentation and response speed separate winners. We build websites and campaigns that can compete in one of Pakistan's most active digital landscapes.",
    intro: [
      "Lahore combines a large consumer base with strong retail, fashion, food, education, healthcare and real estate sectors. Digital competition is intense: established brands invest in creative and paid media, while newer businesses launch polished storefronts and social channels. Standing out requires more than a template website and occasional posting.",
      "The city's customers discover brands on social media, compare on Google and expect to order, book or message immediately. For retail and food businesses, mobile checkout and WhatsApp ordering matter. For service businesses, clear proof, reviews and fast follow-up matter. The common thread is a short path from interest to action.",
      "We support Lahore clients across website development, e-commerce, local and national SEO, Meta and Google advertising, and automation. Campaigns are measured against enquiries and sales, not likes. Where a brand needs a stronger foundation, we address positioning and identity before spending more on traffic.",
    ],
    areas: ["Gulberg", "DHA", "Model Town", "Johar Town", "Faisal Town", "Cantt", "Bahria Town", "Lake City"],
    services: [
      "website-development",
      "seo-services",
      "google-ads-management",
      "social-media-marketing",
      "branding-design",
      "ai-agents-automation",
    ],
    industries: [
      "ecommerce",
      "restaurants-food",
      "interiors-flooring-retail",
      "education-institutes",
      "healthcare-clinics",
      "real-estate-construction",
    ],
    faqs: [
      {
        q: "Do you build e-commerce stores for Lahore retailers?",
        a: "Yes. We build new stores and improve existing ones, covering product pages, payments, delivery, SEO and retention messaging. The platform choice depends on catalogue size and operations rather than a fixed preference.",
      },
      {
        q: "How competitive is digital advertising in Lahore?",
        a: "It is competitive, especially in fashion, food, property and education, which affects cost per click and cost per lead. We manage that with tight targeting, strong landing pages and honest scaling based on what converts, not by chasing volume for its own sake.",
      },
      {
        q: "Can you manage social media for a consumer brand?",
        a: "Yes. We handle strategy, calendars, creative, copy, paid Meta campaigns and reporting. For businesses with strong visual products, we plan the content around the buying journey and test creative formats rather than posting the same template repeatedly.",
      },
      {
        q: "Can you help with both local and nationwide SEO?",
        a: "Yes. Local SEO targets customers in specific Lahore areas and nearby cities, while national SEO targets service or product demand across Pakistan. The content architecture and campaign priorities differ, so we separate the two clearly.",
      },
    ],
    nearby: ["islamabad", "rawalpindi", "karachi"],
  },
  {
    slug: "karachi",
    city: "Karachi",
    province: "Sindh",
    h1: "Web Development & Digital Growth Agency in Karachi",
    metaTitle: "Digital Agency in Karachi | 360 Business Consultants",
    metaDescription:
      "Websites, e-commerce, B2B systems, SEO and paid media for Karachi businesses — from finance and manufacturing to retail, food and healthcare brands.",
    summary:
      "Karachi operates at national scale: ports, finance, manufacturing, export and a vast consumer market. We help businesses here build digital systems that handle complexity without slowing the customer journey.",
    intro: [
      "Karachi's economy spans port and logistics, banking and finance, manufacturing, export trade and a dense consumer market. Businesses often serve multiple audiences at once: international buyers, national distributors, corporate clients and individual consumers. A website has to organise that complexity without making the experience confusing.",
      "For B2B and export businesses, credibility is everything. Buyers check capabilities, certifications, product detail and responsiveness. For consumer brands, competition is intense and convenience wins: fast product pages, reliable checkout, clear delivery information and a WhatsApp channel that answers quickly.",
      "Our Karachi engagements range from corporate and e-commerce websites to custom software, AI-assisted enquiry handling and demand generation. We pay particular attention to speed on mobile networks, robust form and tracking setup, and straightforward reporting across teams and locations.",
    ],
    areas: ["Clifton", "DHA", "Gulshan-e-Iqbal", "Saddar", "PECHS", "Korangi", "SITE Area", "North Nazimabad"],
    services: [
      "website-development",
      "custom-software-development",
      "seo-services",
      "google-ads-management",
      "ai-agents-automation",
      "business-consulting",
    ],
    industries: [
      "corporate-business",
      "manufacturing-export",
      "ecommerce",
      "healthcare-clinics",
      "restaurants-food",
      "startups-saas",
    ],
    faqs: [
      {
        q: "Do you work with Karachi exporters and manufacturers?",
        a: "Yes. We build B2B websites focused on product specifications, capabilities, certifications and RFQ workflows. Where an ERP or inventory system exposes data, we connect it so quotations and product information stay consistent.",
      },
      {
        q: "Can you support multi-location retail or clinic groups?",
        a: "Yes. We structure separate location pages, Google Business Profiles, booking or ordering rules and reporting by branch. Customers see the nearest location while management sees performance across the group.",
      },
      {
        q: "How do you handle large product catalogues?",
        a: "We design the category and filter structure around customer decision-making, then choose a platform that can handle the catalogue and your operational workflow. For very large ranges, feed management and automated product data become part of the engagement.",
      },
      {
        q: "Can you integrate with our existing ERP or CRM?",
        a: "Where an API or reliable data export exists, yes. We assess the integration during discovery, document dependencies and build the connection with fallback processes. Legacy systems may need an intermediate service to keep data consistent.",
      },
    ],
    nearby: ["lahore", "islamabad", "rawalpindi"],
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((location) => location.slug === slug);
}

export const locationSlugs = locations.map((location) => location.slug);
