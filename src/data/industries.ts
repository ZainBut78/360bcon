import type { Faq } from "@/data/services";

export type IndustryIcon =
  | "building"
  | "cart"
  | "utensils"
  | "home"
  | "health"
  | "education"
  | "plane"
  | "sofa"
  | "factory"
  | "rocket";

export type Industry = {
  slug: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  icon: IndustryIcon;
  summary: string;
  intro: string[];
  problems: { title: string; text: string }[];
  features: { title: string; text: string }[];
  services: string[];
  faqs: Faq[];
};

export const industries: Industry[] = [
  {
    slug: "corporate-business",
    title: "Corporate & Professional Services",
    h1: "Digital Solutions for Corporate Businesses in Pakistan",
    metaTitle: "Corporate Business Solutions in Pakistan | 360BC",
    metaDescription:
      "Corporate websites, SEO, custom software and automation for professional services firms that need a credible digital presence and efficient internal systems.",
    icon: "building",
    summary:
      "For consultancies, law firms, accountancies and corporate groups, the website is a credibility check and the back office is where margin is won. We build professional digital presence and the internal systems that reduce manual work.",
    intro: [
      "Corporate buyers do their homework before they ever call. They compare your website with competitors, look for evidence of expertise, check who leads the firm and decide whether you look substantial enough to shortlist. A dated or vague website creates doubt before the first meeting. We build corporate sites that present services, people and proof clearly, with the structure search engines need to understand the firm.",
      "Behind the website, professional services firms often run on email, spreadsheets and habit. We map the repetitive parts of client intake, document handling, approvals and reporting, then build or integrate systems that reduce the manual load. The goal is a digital operation that matches the quality of the advice you sell.",
    ],
    problems: [
      {
        title: "A website that undersells the firm",
        text: "The site lists services but never demonstrates expertise, people or process, so visitors cannot tell you apart from a much smaller competitor.",
      },
      {
        title: "Enquiries handled inconsistently",
        text: "Leads arrive by email, phone and WhatsApp with no shared record, no follow-up rhythm and no clear owner for each opportunity.",
      },
      {
        title: "Manual reporting",
        text: "Leadership spends days assembling reports from multiple spreadsheets instead of making decisions from a single trusted view.",
      },
      {
        title: "Slow internal processes",
        text: "Client onboarding, document collection and approvals depend on email threads, which creates delays and lost information.",
      },
    ],
    features: [
      {
        title: "Corporate website",
        text: "Service pages, team profiles, case study templates, insights and careers content presented with a credible, professional design.",
      },
      {
        title: "Thought leadership",
        text: "A structured insights section that lets partners publish expertise and gives search engines fresh, relevant content.",
      },
      {
        title: "Client intake workflows",
        text: "Structured forms, document uploads, qualification questions and notifications that replace scattered email threads.",
      },
      {
        title: "Secure client portals",
        text: "Role-based areas for documents, project status and communication where the sensitivity of the work justifies it.",
      },
      {
        title: "Reporting dashboards",
        text: "A single dashboard for pipeline, utilisation, client activity or other numbers leadership actually reviews.",
      },
      {
        title: "CRM & automation",
        text: "Contact records, follow-up reminders, proposal tracking and AI-assisted first responses connected to the website.",
      },
    ],
    services: [
      "website-development",
      "seo-services",
      "custom-software-development",
      "ai-agents-automation",
      "branding-design",
    ],
    faqs: [
      {
        q: "Can you redesign our corporate site without losing search visibility?",
        a: "Yes. We audit existing pages, rankings and backlinks first, keep what works, map redirects for anything that moves and migrate content deliberately. The launch plan includes crawl checks so Google finds the new structure quickly.",
      },
      {
        q: "Can you provide procurement documentation?",
        a: "We can supply a written scope, timeline, deliverables and commercial proposal suitable for procurement review. Where your process requires specific vendor forms or compliance documents, share them and we will complete what applies.",
      },
      {
        q: "Is a custom client portal secure enough for confidential documents?",
        a: "Security is designed around the sensitivity of the data. That includes role-based access, encrypted connections, audit trails, backup policy and clear retention rules. We document the approach so your team understands both the controls and the responsibilities.",
      },
      {
        q: "Can the website support multiple offices or entities?",
        a: "Yes. We can structure separate office or brand pages, location-specific content and shared service pages, or build a multi-entity architecture. The right approach depends on how much content genuinely differs between offices.",
      },
      {
        q: "Do you work with our internal IT team?",
        a: "Often. We can lead the project, provide technical specifications for your team or integrate with existing systems and policies. Clear ownership is agreed at the start so decisions do not stall.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "E-commerce & Online Retail",
    h1: "E-commerce Websites & Growth for Online Retailers",
    metaTitle: "E-commerce Development & Marketing | 360BC",
    metaDescription:
      "E-commerce website development, SEO, Meta and Google Ads for online retailers that want lower marketplace fees, higher trust and more repeat customers.",
    icon: "cart",
    summary:
      "Owning your store means owning the customer relationship, the data and the margin. We build and grow e-commerce experiences that load fast, make buying simple and turn first orders into repeat purchases.",
    intro: [
      "Marketplaces can start sales quickly, but the commission, lack of customer data and price competition make them a weak long-term foundation. A well-run own store lets you control the brand experience, collect first-party data and build repeat purchase flows. The challenge is earning enough trust and traffic to make that store work.",
      "We handle both sides: the store itself and the demand that feeds it. Product pages are built for clarity, speed and search. Checkout is simplified for local payment habits. Then SEO, Meta ads, Google Ads and retention messaging work together so the store is not sitting silently waiting for visitors.",
    ],
    problems: [
      {
        title: "Marketplace dependency",
        text: "High commissions, limited customer data and constant price pressure make profitability fragile as soon as ad costs rise.",
      },
      {
        title: "Weak product pages",
        text: "Poor photography, thin descriptions and missing delivery or returns information create doubt at the exact moment of decision.",
      },
      {
        title: "Slow mobile checkout",
        text: "Heavy themes, too many steps and limited local payment options cause shoppers to abandon before completing an order.",
      },
      {
        title: "No repeat purchase system",
        text: "The business acquires customers but never communicates with them again, leaving revenue and loyalty on the table.",
      },
    ],
    features: [
      {
        title: "Store build or migration",
        text: "A fast store on Shopify or a custom Next.js stack, with a planned migration that preserves products, customers and search URLs.",
      },
      {
        title: "Conversion-focused product pages",
        text: "Clear photography guidance, structured descriptions, sizing and delivery information, reviews where genuine, and simple add-to-cart flows.",
      },
      {
        title: "Local & international payments",
        text: "Integration of the gateways your customers actually use, including card, bank transfer, cash on delivery and local wallets.",
      },
      {
        title: "Inventory & order operations",
        text: "Stock visibility, order status, courier integration and notifications that reduce manual customer service questions.",
      },
      {
        title: "E-commerce SEO",
        text: "Category architecture, product schema, internal linking, content and technical fixes that help products appear in relevant searches.",
      },
      {
        title: "Retention flows",
        text: "Email, WhatsApp and SMS journeys for abandoned carts, order updates, review requests and repeat purchase offers.",
      },
    ],
    services: [
      "website-development",
      "seo-services",
      "google-ads-management",
      "social-media-marketing",
      "ai-agents-automation",
    ],
    faqs: [
      {
        q: "Should we use Shopify or a custom store?",
        a: "Shopify is often the fastest route for a standard retail catalogue where the team wants to manage products easily. A custom build makes sense when the buying experience, integrations or business model are unusual. We recommend based on catalogue size, operations and growth plans, not on what is easiest for us.",
      },
      {
        q: "Which payment methods can you integrate in Pakistan?",
        a: "We integrate the gateways your business is eligible for, which commonly include card processing, bank transfer, cash on delivery and local wallets. Availability and fees depend on the provider and your account status. We document the checkout flow and test every method before launch.",
      },
      {
        q: "Can you migrate our store without losing SEO?",
        a: "Yes, with planning. We inventory existing URLs, preserve the valuable ones, create a full redirect map, migrate content and structured data, and monitor indexing after launch. Impulse migrations without redirects are what cause traffic collapse.",
      },
      {
        q: "Can you integrate our courier and inventory systems?",
        a: "Where the provider offers an API, yes. We connect order creation, tracking updates, stock levels and notifications so your team is not copying data between systems. If no API exists, we discuss a practical alternative.",
      },
      {
        q: "How much should we budget for e-commerce ads?",
        a: "Ad budget depends on your average order value, margin and how competitive the category is. We start with a test budget based on those numbers, measure cost per purchase, then scale only what is profitable. Spend is paid directly to the ad platforms.",
      },
      {
        q: "Do you handle product photography?",
        a: "We can direct the photography and prepare assets, and we coordinate with photographers where a shoot is required. Strong, consistent product images are one of the highest-impact investments for an online store, so we treat them as part of the conversion work.",
      },
    ],
  },
  {
    slug: "restaurants-food",
    title: "Restaurants & Food Businesses",
    h1: "Websites, Online Ordering & Marketing for Restaurants",
    metaTitle: "Restaurant Websites & Online Ordering | 360BC",
    metaDescription:
      "Restaurant website design, direct online ordering, reservations, loyalty and local marketing that reduce commission dependency and build repeat customers.",
    icon: "utensils",
    summary:
      "Delivery apps bring orders but take commission and keep the customer relationship. We help restaurants build a direct online presence with menus, ordering, reservations and local marketing that brings diners back.",
    intro: [
      "A restaurant's digital presence is no longer optional. Diners check the menu, photos and reviews on their phone before choosing where to eat, and they expect to order or book without a phone call. Aggregators fill part of that gap, but the commission and lack of customer ownership make them expensive as a primary channel.",
      "We build restaurant sites that make the food look good and the process effortless: an up-to-date menu, direct ordering, table reservations and a WhatsApp line for questions. Local SEO, Google Business Profile and social content then make sure nearby customers find you when they are deciding where to eat.",
    ],
    problems: [
      {
        title: "Aggregator commissions",
        text: "Every delivery order through a marketplace carries a fee, which squeezes already thin restaurant margins.",
      },
      {
        title: "Missed calls and messages",
        text: "Staff are busy during service, so phone and WhatsApp enquiries go unanswered and reservations are lost.",
      },
      {
        title: "Menus that are out of date",
        text: "PDF menus and old social posts show prices or dishes that no longer exist, creating friction and distrust.",
      },
      {
        title: "No customer data",
        text: "The restaurant knows the delivery app, not the diner, so it cannot bring customers back directly.",
      },
    ],
    features: [
      {
        title: "Digital menu",
        text: "A fast, mobile-first menu with categories, prices, dietary labels, photos and the ability to update items in minutes.",
      },
      {
        title: "Direct online ordering",
        text: "Pickup and delivery ordering with delivery zones, order minimums, payment options and automatic order notifications.",
      },
      {
        title: "Table reservations",
        text: "A booking form or integration with your reservation system, with confirmation and reminder messages.",
      },
      {
        title: "Delivery tracking",
        text: "Order status updates for the kitchen and the customer, plus courier integration where available.",
      },
      {
        title: "Loyalty & repeat visits",
        text: "WhatsApp or email campaigns, birthday offers and a simple loyalty mechanic that rewards returning diners.",
      },
      {
        title: "Local discovery",
        text: "Google Business Profile, local SEO, review guidance and location pages that help nearby customers find you.",
      },
      {
        title: "QR table menus",
        text: "Scan-to-view menus for dine-in that are always current and can highlight specials without reprinting.",
      },
    ],
    services: [
      "website-development",
      "ai-agents-automation",
      "social-media-marketing",
      "seo-services",
      "google-ads-management",
    ],
    faqs: [
      {
        q: "Should we build our own ordering or keep using delivery apps?",
        a: "Most restaurants benefit from both. Apps provide discovery and delivery logistics; your own ordering channel protects margin and gives you customer data. We usually recommend starting with a direct pickup and delivery flow, then using apps strategically rather than as the only channel.",
      },
      {
        q: "Can customers pay online?",
        a: "Yes, subject to your payment provider. We integrate card payments, local wallets or cash on delivery depending on your setup and customer expectations. Every option is tested before launch and explained clearly at checkout.",
      },
      {
        q: "How does the menu stay updated?",
        a: "The menu is managed from a simple dashboard by your team. Items, prices, availability and sold-out status can be changed without a developer, so the website always matches what the kitchen is actually serving.",
      },
      {
        q: "Can you handle delivery logistics?",
        a: "We integrate with courier services that expose an API for order creation and tracking. For in-house delivery, we can support zones, fees and status updates. The right setup depends on your volume and operating model.",
      },
      {
        q: "Do you help with food photography?",
        a: "We plan the shot list, direct the photography and optimise the final images for the web. A photographer is arranged separately if needed. Good food images consistently improve both appetite appeal and conversion.",
      },
      {
        q: "Can you market multiple branches?",
        a: "Yes. We can build location pages, separate Google Business Profiles and local campaigns for each branch while keeping brand consistency. Reporting can be split by location so you see which branch needs attention.",
      },
    ],
  },
  {
    slug: "real-estate-construction",
    title: "Real Estate & Construction",
    h1: "Digital Systems for Real Estate & Construction",
    metaTitle: "Real Estate Website & CRM Solutions | 360BC",
    metaDescription:
      "Real estate websites, property listings, project pages, CRM and lead automation for developers, agencies and construction companies in Pakistan.",
    icon: "home",
    summary:
      "Property buyers research online, compare options and expect a fast answer. We build real estate websites with strong project presentation, searchable listings and a lead system that keeps enquiries from disappearing.",
    intro: [
      "Real estate decisions are high-value and emotional, and most of the research happens before an agent is involved. Buyers want clear project information, real images, floor plans, payment plans and location context. A confusing website or outdated listing loses them to a competitor that presents the same opportunity better.",
      "The other half of the problem is follow-up. Enquiries arrive across portals, ads, WhatsApp and walk-ins, and without a single system, promising leads go cold. We connect the website, campaign landing pages and CRM so every enquiry is recorded, assigned and followed up with a clear next step.",
    ],
    problems: [
      {
        title: "Poor project presentation",
        text: "Projects are shown through scattered photos and vague PDFs instead of a structured page with plans, amenities, location and payment details.",
      },
      {
        title: "Leads lost after the click",
        text: "Enquiries from portals, ads and calls are not centralised, so agents duplicate work and follow-up depends on memory.",
      },
      {
        title: "Outdated listings",
        text: "Sold or unavailable properties stay online, wasting buyer time and damaging trust in the agency.",
      },
      {
        title: "Weak local search presence",
        text: "The business is invisible for area-specific searches where buyers are actively looking for projects or agents.",
      },
    ],
    features: [
      {
        title: "Project & property pages",
        text: "Structured pages with galleries, floor plans, amenities, location, payment plans and clear enquiry actions.",
      },
      {
        title: "Searchable listings",
        text: "Filters for area, price, type, bedrooms and status, with a manageable dashboard for your team to update availability.",
      },
      {
        title: "Lead capture & CRM",
        text: "Forms, WhatsApp clicks and call tracking feeding one pipeline with assignment, reminders and follow-up status.",
      },
      {
        title: "Campaign landing pages",
        text: "Focused pages for launches and paid campaigns, built to match the ad promise and capture qualified interest.",
      },
      {
        title: "Location content",
        text: "Area guides and local pages that answer buyer questions and help the business appear in location-based searches.",
      },
      {
        title: "Virtual tours & media",
        text: "Integration of 360 tours, drone footage and professional imagery where the project warrants the investment.",
      },
      {
        title: "Agent enablement",
        text: "Shareable property links, downloadable brochures and consistent proposal templates for the sales team.",
      },
    ],
    services: [
      "website-development",
      "google-ads-management",
      "seo-services",
      "custom-software-development",
      "branding-design",
    ],
    faqs: [
      {
        q: "Can you import listings from property portals?",
        a: "Where the portal provides a feed or API and your agreement permits it, yes. Otherwise we set up a simple internal listing workflow so your team updates one place and the website stays current.",
      },
      {
        q: "Do you build a CRM or use an existing one?",
        a: "Both are possible. If you already use a CRM with an API, we integrate it. If not, we can build a focused pipeline for leads, follow-ups and reporting, or configure a suitable off-the-shelf option for your team size.",
      },
      {
        q: "Can agents update listings themselves?",
        a: "Yes. We provide a role-based dashboard where authorised staff can add properties, update status, change prices and upload media without breaking the design or affecting other content.",
      },
      {
        q: "Are virtual tours worth it?",
        a: "For premium projects and overseas buyers, they can significantly improve qualification because buyers arrive with a clearer understanding. For smaller listings, strong photography and floor plans may be enough. We advise based on the project and audience.",
      },
      {
        q: "How do you improve lead quality from ads?",
        a: "We use campaign-specific landing pages, qualifying questions, budget and timeline fields, and fast WhatsApp follow-up. Tracking shows which campaigns produce genuine buyer conversations rather than low-intent form fills.",
      },
      {
        q: "Can the website support multiple projects and locations?",
        a: "Yes. Projects, developments and area pages can be structured separately with their own galleries and details. This also creates useful internal linking and local search coverage.",
      },
    ],
  },
  {
    slug: "healthcare-clinics",
    title: "Healthcare & Clinics",
    h1: "Patient-First Websites & Systems for Clinics",
    metaTitle: "Healthcare Website & Patient Systems | 360BC",
    metaDescription:
      "Healthcare website design, appointment booking, patient communication and local SEO for clinics, hospitals and practitioners in Pakistan.",
    icon: "health",
    summary:
      "Patients choose care with a mix of urgency and anxiety. A clear, trustworthy website and an easy booking process reduce friction for them and repetitive phone work for your staff.",
    intro: [
      "Healthcare websites carry a higher standard of clarity and care. Patients need to know what you treat, who the doctors are, where you are, what it costs and how to book — quickly and on a phone. They also need reassurance about privacy and professionalism. Sensitive claims and confusing navigation undermine trust at the worst possible moment.",
      "We build healthcare sites around patient journeys: finding the right service, checking credentials, booking an appointment and receiving the right reminders. Local SEO helps nearby patients find the clinic, while simple automation reduces missed calls and no-shows. We keep medical claims factual and let your clinicians approve clinical content.",
    ],
    problems: [
      {
        title: "Phone-dependent booking",
        text: "Appointments are only available by phone during working hours, so patients book elsewhere when the line is busy.",
      },
      {
        title: "No-shows",
        text: "Without confirmation and reminder messages, a meaningful share of booked slots are wasted.",
      },
      {
        title: "Unclear service information",
        text: "Patients cannot quickly understand which doctor or service fits their concern, leading to wrong appointments and frustration.",
      },
      {
        title: "Weak local visibility",
        text: "The clinic does not appear well for nearby searches such as specialty plus area, where intent is highest.",
      },
    ],
    features: [
      {
        title: "Doctor & service profiles",
        text: "Clear profiles with qualifications, specialties, languages and consultation details, reviewed and approved by your team.",
      },
      {
        title: "Appointment booking",
        text: "Online booking with doctor, service, date and time selection, plus confirmation and rescheduling options.",
      },
      {
        title: "WhatsApp reminders",
        text: "Automated confirmations, reminders and follow-up instructions that reduce no-shows and repetitive calls.",
      },
      {
        title: "Patient information portal",
        text: "Secure access to reports, prescriptions or preparation instructions where appropriate and properly controlled.",
      },
      {
        title: "Local SEO",
        text: "Google Business Profile, location pages, service and specialty content, and accurate NAP details across the web.",
      },
      {
        title: "Accessible design",
        text: "Readable typography, strong contrast and simple navigation that work for older patients and slow connections.",
      },
    ],
    services: [
      "website-development",
      "seo-services",
      "ai-agents-automation",
      "custom-software-development",
      "google-ads-management",
    ],
    faqs: [
      {
        q: "How do you protect patient privacy?",
        a: "We collect only the information a booking or enquiry needs, limit access by role, use secure connections and define retention rules with you. Clinical content and any patient-facing advice are approved by your clinicians. We avoid unnecessary data collection rather than storing more than required.",
      },
      {
        q: "Can patients book appointments online?",
        a: "Yes. Booking can connect to a calendar or practice management workflow, with rules for doctor availability, service duration and buffers. Confirmation and reminder messages are configured around your process.",
      },
      {
        q: "Can you send reminders through WhatsApp?",
        a: "Yes, using the WhatsApp Business API with approved message templates. Patients receive confirmations, reminders and preparation instructions, and can reply to reschedule where your workflow allows.",
      },
      {
        q: "Do you make medical claims on the website?",
        a: "No. Our role is presentation, not clinical advice. We write around the services and information you provide, and your clinicians review any medical statements. We avoid exaggerated outcomes or guarantees.",
      },
      {
        q: "Can you help a multi-branch clinic?",
        a: "Yes. Each branch can have its own location page, profile and booking rules, while sharing service and doctor content where appropriate. Reporting can be separated by branch.",
      },
      {
        q: "Can you run Google Ads for a clinic?",
        a: "Yes, with careful compliance and honest messaging. Campaigns focus on services, locations and patient intent, and we avoid prohibited or misleading claims. Landing pages and tracking are set up to measure appointment enquiries.",
      },
    ],
  },
  {
    slug: "education-institutes",
    title: "Education & Institutes",
    h1: "Websites, Portals & LMS for Education Institutes",
    metaTitle: "Education Websites & LMS Development | 360 Business Consultants",
    metaDescription:
      "School, college and academy websites with admissions portals, LMS, fee payments and communication tools that reduce admin work and improve enrolment.",
    icon: "education",
    summary:
      "Parents and students judge an institute online before they visit. We build education websites that explain programmes clearly, simplify admissions and connect the tools staff use every day.",
    intro: [
      "Enrolment is seasonal and competitive. During admissions, parents compare programmes, fees, facilities and outcomes across several institutes, often on a phone and often in a hurry. A website with outdated fee pages, missing programme details or a broken enquiry form quietly loses applications. Clear information and a simple application flow make the difference.",
      "Beyond admissions, institutes carry heavy administrative load: forms, fee collection, attendance, parent communication and learning material. We connect the public website with an LMS, portal or payment workflow so staff are not re-entering the same information and parents receive consistent updates.",
    ],
    problems: [
      {
        title: "Admissions friction",
        text: "Paper forms, unclear fee structures and slow responses discourage families who are comparing several institutes at once.",
      },
      {
        title: "Outdated programme information",
        text: "Courses, schedules and faculty details are scattered across old PDFs and social posts, so families cannot trust the site.",
      },
      {
        title: "Administrative duplication",
        text: "Student data is entered into separate systems, attendance and fee records conflict, and parents receive inconsistent information.",
      },
      {
        title: "Weak digital learning",
        text: "Course material and assessments are shared through messaging apps with no structure, tracking or reliable access.",
      },
    ],
    features: [
      {
        title: "Programme & faculty pages",
        text: "Structured pages for each programme, level, schedule and faculty member, written for families and search engines.",
      },
      {
        title: "Online admissions",
        text: "Application forms, document uploads, fee instructions and status updates, with an admin view for the admissions team.",
      },
      {
        title: "LMS & course delivery",
        text: "Course content, assignments, quizzes and progress tracking, either as a custom module or an integrated platform.",
      },
      {
        title: "Fee payments",
        text: "Online payment options with receipts and reconciliation support, reducing cash handling and manual record-keeping.",
      },
      {
        title: "Parent communication",
        text: "Announcements, attendance alerts and reminders through email or WhatsApp, with templates approved by the institute.",
      },
      {
        title: "Student & staff portals",
        text: "Role-based dashboards for results, schedules, documents and requests, accessible on mobile devices.",
      },
      {
        title: "Local & programme SEO",
        text: "Search-friendly programme pages, location content and FAQs that answer the questions families actually ask.",
      },
    ],
    services: [
      "website-development",
      "custom-software-development",
      "seo-services",
      "ai-agents-automation",
      "social-media-marketing",
    ],
    faqs: [
      {
        q: "Should we build an LMS or use an existing platform?",
        a: "If you need standard course delivery, an established LMS is usually faster and cheaper. A custom build makes sense when your pedagogy, reporting, integrations or fee model are distinctive. We evaluate both honestly before recommending a path.",
      },
      {
        q: "Can parents apply and pay online?",
        a: "Yes. Applications can capture student details and documents, while fee payments are handled through an eligible payment provider. Admin staff see submissions and payment status in one place, with exports where needed.",
      },
      {
        q: "How is student data protected?",
        a: "Access is role-based, connections are secure and data collection is limited to what the process requires. We agree retention and access rules with the institute and document who can see what. Minors' data receives particular care.",
      },
      {
        q: "Can you connect the website to our existing student system?",
        a: "Where the system provides an API or supported import, yes. We assess the integration options during discovery and document any manual steps that remain. Connecting a legacy system can take longer than building the public site.",
      },
      {
        q: "Can you help with admissions marketing?",
        a: "Yes. We can create campaign landing pages, social content and Google Ads for programme intakes, with tracking for applications rather than just clicks. Messaging stays honest and specific to the programmes offered.",
      },
      {
        q: "Do you support multiple campuses?",
        a: "Yes. Campuses can have their own pages, contact details and programme availability while sharing central content. Reporting and admissions can be separated by campus if required.",
      },
    ],
  },
  {
    slug: "hotels-travel-tourism",
    title: "Hotels, Travel & Tourism",
    h1: "Websites & Direct Bookings for Hotels and Travel",
    metaTitle: "Hotel & Travel Website Development | 360 Business Consultants",
    metaDescription:
      "Hotel and travel websites with direct booking, destination content, SEO and paid campaigns that reduce OTA dependency and fill rooms profitably.",
    icon: "plane",
    summary:
      "Travellers research, compare and book on their phones, often across several sites. We build hospitality websites that show the experience clearly, make direct booking easy and bring the right guests to your door.",
    intro: [
      "OTA listings provide reach but charge commission and control the guest relationship. A strong direct booking channel gives hotels, guest houses, tour operators and resorts a better margin and a direct line to future guests. The website must earn that direct booking by presenting the property and destination with confidence.",
      "We combine visual storytelling with practical booking detail: rooms, rates, amenities, location, policies and availability. Destination content and local SEO capture travellers researching the area, while campaigns target the seasons and audiences that matter. WhatsApp handles the questions that need a quick human reply.",
    ],
    problems: [
      {
        title: "OTA commission pressure",
        text: "A large share of bookings arrive through platforms that take a percentage and limit access to guest data.",
      },
      {
        title: "Booking friction",
        text: "Enquiry-only websites require back-and-forth emails, so travellers book elsewhere while they wait for confirmation.",
      },
      {
        title: "Thin destination content",
        text: "The property is presented in isolation without the local context travellers need to choose a destination and plan a stay.",
      },
      {
        title: "Seasonal demand swings",
        text: "Revenue depends heavily on peak season because there is no system for off-season offers or repeat guest marketing.",
      },
    ],
    features: [
      {
        title: "Direct booking engine",
        text: "Room types, rates, availability and secure booking with confirmation, integrated with your property management system where possible.",
      },
      {
        title: "Immersive property pages",
        text: "Galleries, virtual tours, amenities, dining, policies and location presented with fast, mobile-friendly media.",
      },
      {
        title: "Destination content",
        text: "Guides to local attractions, itineraries and travel tips that support search visibility and help guests plan.",
      },
      {
        title: "WhatsApp concierge",
        text: "An AI-assisted or human WhatsApp line for availability, directions, packages and special requests.",
      },
      {
        title: "OTA & channel management",
        text: "Integration with channel managers so rates and availability stay consistent across direct and third-party channels.",
      },
      {
        title: "Repeat guest marketing",
        text: "Email and WhatsApp campaigns for returning guests, seasonal offers and packages, with consent handled properly.",
      },
      {
        title: "Reviews & trust",
        text: "Display genuine guest reviews from platforms you use, with structured data and no invented testimonials.",
      },
    ],
    services: [
      "website-development",
      "seo-services",
      "google-ads-management",
      "social-media-marketing",
      "ai-agents-automation",
    ],
    faqs: [
      {
        q: "Can you connect a booking engine to our property management system?",
        a: "Where your PMS or channel manager offers an API, yes. The booking flow can check availability and send reservations into your existing system. If no integration exists, we discuss a manual process that still gives guests a smooth experience.",
      },
      {
        q: "Will direct booking hurt our OTA relationships?",
        a: "No. Direct booking works alongside OTA listings. The goal is to give travellers a direct option, particularly repeat guests and people who find you through your own marketing, while maintaining your presence on the platforms.",
      },
      {
        q: "Do we need professional photography?",
        a: "For hospitality, yes — imagery is one of the strongest conversion drivers. We plan the shot list and direct the shoot, then optimise the images for fast loading. If you already have strong photography, we can work with it.",
      },
      {
        q: "Can you market different seasons and packages?",
        a: "Yes. We plan campaigns around peak, shoulder and off-season offers, with landing pages and tracking for enquiries and bookings. Packages can be updated by your team without a developer.",
      },
      {
        q: "Can the site support multiple properties?",
        a: "Yes. Each property can have its own pages, booking rules and galleries, with a group-level brand site linking them together. Reporting can be separated per property.",
      },
      {
        q: "Do you support international guests?",
        a: "Yes. We write clear English content, show currency and policy information where relevant and design for international mobile connections. Payment options depend on your booking provider and the markets you serve.",
      },
    ],
  },
  {
    slug: "interiors-flooring-retail",
    title: "Interiors, Flooring & Retail",
    h1: "Websites & Local Marketing for Interiors and Flooring Retailers",
    metaTitle: "Interiors & Flooring Retail Websites | 360BC",
    metaDescription:
      "Websites, catalogues and local marketing for interior designers, flooring showrooms and home improvement retailers that turn inspiration into enquiries.",
    icon: "sofa",
    summary:
      "Customers exploring interiors and flooring need to see the product, understand the price range and trust the installation. We build visual catalogues and local campaigns that turn browsing into showroom visits and quote requests.",
    intro: [
      "Interior and flooring purchases are visual, considered and local. Customers browse inspiration on social media, compare materials and then look for a showroom or installer nearby. If your website has a thin gallery and no pricing context, the enquiry goes to a competitor with clearer information.",
      "We build product catalogues that are easy to browse on a phone, with material details, finish options, care guidance and project galleries. Local SEO and paid social reach people in your service area, while WhatsApp and quote forms make it simple to ask about a specific product or installation.",
    ],
    problems: [
      {
        title: "Catalogue hard to browse",
        text: "Large product ranges are shown in unstructured galleries with no filters, so customers cannot find the right material or finish.",
      },
      {
        title: "No price context",
        text: "Visitors cannot tell whether the range fits their budget and hesitate to enquire, reducing qualified quote requests.",
      },
      {
        title: "Inspiration without proof",
        text: "Beautiful images are not enough; customers want to see completed installations, process and aftercare.",
      },
      {
        title: "Weak local reach",
        text: "The showroom does not appear for area-specific searches where homeowners and contractors are looking.",
      },
    ],
    features: [
      {
        title: "Visual product catalogue",
        text: "Filterable categories for materials, finishes, sizes and brands, with high-quality images and clear specifications.",
      },
      {
        title: "Project gallery",
        text: "Completed installations presented with location, materials used and a short story that builds confidence.",
      },
      {
        title: "Quote requests",
        text: "Forms and WhatsApp flows that let customers send room details, measurements or inspiration images for a useful quote.",
      },
      {
        title: "Showroom pages",
        text: "Location, opening hours, directions, contact options and appointment booking for each showroom.",
      },
      {
        title: "Local SEO & Google Business",
        text: "Optimised profiles, location pages and review guidance that help nearby customers find the showroom.",
      },
      {
        title: "Paid social campaigns",
        text: "Inspiration-led campaigns targeting homeowners in your service area, with retargeting for people who browsed.",
      },
      {
        title: "Trade & designer enquiries",
        text: "A separate path for architects, contractors and designers to request samples, pricing or trade terms.",
      },
    ],
    services: [
      "website-development",
      "social-media-marketing",
      "google-ads-management",
      "seo-services",
      "branding-design",
    ],
    faqs: [
      {
        q: "Can the website handle a large product catalogue?",
        a: "Yes. We design the catalogue structure first, then decide whether a CMS, e-commerce platform or custom database suits the range. Filters and categories are built around how customers actually choose materials, not around your internal stock codes.",
      },
      {
        q: "Can customers request samples?",
        a: "Yes. Sample requests can be handled through a form or WhatsApp flow, with the customer selecting products and providing delivery details. Your team receives a structured request instead of a vague message.",
      },
      {
        q: "Should we show prices?",
        a: "Showing a starting price or price range often improves enquiry quality because customers self-qualify. Exact pricing may depend on measurements and installation. We recommend a clear range with an explanation of what affects the final quote.",
      },
      {
        q: "Do you build room visualisers?",
        a: "We can integrate a visualiser where you have suitable product imagery and a clear use case. It is a significant piece of work, so we assess whether it will genuinely improve enquiries before recommending it over a strong gallery and sample service.",
      },
      {
        q: "How do you target local customers?",
        a: "Local SEO, Google Business Profiles, location pages, Meta ads with radius targeting and Google Ads for area-based searches. Tracking shows which channels produce quote requests and showroom visits.",
      },
      {
        q: "Can you improve our product photography?",
        a: "We plan the visual requirements, direct the photography and prepare web-ready images. Consistent lighting, scale references and installation shots make a major difference to how premium the range feels.",
      },
    ],
  },
  {
    slug: "manufacturing-export",
    title: "Manufacturing & Export",
    h1: "B2B Websites & Digital Systems for Manufacturers and Exporters",
    metaTitle: "Manufacturing & Export B2B Websites | 360 Business Consultants",
    metaDescription:
      "B2B websites, product catalogues, RFQ systems and ERP integration for Pakistani manufacturers and exporters selling to international buyers.",
    icon: "factory",
    summary:
      "International buyers shortlist suppliers before contacting them. A credible B2B website with clear capabilities, certifications and a fast RFQ process is part of the sales team, not a marketing extra.",
    intro: [
      "Export buyers assess suppliers remotely: product range, production capacity, certifications, quality control, packaging and responsiveness. Trade show contacts and directories help, but buyers still check the website to confirm the business is real, organised and easy to work with. A weak site creates doubt that no brochure can fix.",
      "We build B2B websites around the buyer's questions, with detailed product and capability pages, certifications and a clear request-for-quote flow. For operations, we connect enquiries, samples, pricing and order data so the export team can respond quickly and consistently across time zones.",
    ],
    problems: [
      {
        title: "Buyers cannot verify capability",
        text: "The site lacks certifications, production details and quality information, so serious international buyers move to a better-documented supplier.",
      },
      {
        title: "Slow quote responses",
        text: "RFQs arrive through scattered emails and take days to answer, while competitors respond with a complete quotation the same day.",
      },
      {
        title: "Product data everywhere",
        text: "Specifications, sizes and packaging details live in different files, creating errors in quotes and order documentation.",
      },
      {
        title: "No digital follow-up",
        text: "Trade show leads and website enquiries are not tracked, so follow-up depends on individual sales habits.",
      },
    ],
    features: [
      {
        title: "Product & capability pages",
        text: "Detailed categories, specifications, materials, MOQs and packaging information structured for international buyers.",
      },
      {
        title: "Certifications & quality",
        text: "A clear place for certificates, compliance information, quality process and factory capability, using documents you provide.",
      },
      {
        title: "RFQ & sample requests",
        text: "Structured forms that capture product, quantity, destination and requirements, with notifications to the right team member.",
      },
      {
        title: "Export inquiry workflows",
        text: "Enquiry assignment, follow-up reminders and proposal templates so international leads are handled consistently.",
      },
      {
        title: "ERP & inventory integration",
        text: "Connections to stock, production or accounting systems where available, reducing duplicate data and quotation errors.",
      },
      {
        title: "Multilingual readiness",
        text: "Content structured for translation and localisation as you enter new markets, without rebuilding the site.",
      },
      {
        title: "Technical SEO",
        text: "Product and capability pages optimised for the searches buyers use, with schema and fast international delivery.",
      },
    ],
    services: [
      "website-development",
      "custom-software-development",
      "seo-services",
      "branding-design",
      "business-consulting",
    ],
    faqs: [
      {
        q: "What should a manufacturer's website include?",
        a: "At minimum: who you are, what you manufacture, product specifications, production capability, certifications, packaging options, destination experience and a clear way to request a quote or sample. International buyers look for evidence, not slogans.",
      },
      {
        q: "Can you integrate our existing ERP or inventory system?",
        a: "Where the system exposes an API or a reliable data export, yes. We assess the integration during discovery and document what can be automated and what remains manual. Legacy systems may need an intermediate layer.",
      },
      {
        q: "Do you write in multiple languages?",
        a: "We can structure the site for localisation and work with translators for target markets. The primary site is English, which is standard for international B2B. Additional languages are added where the market and content justify it.",
      },
      {
        q: "Can you help with B2B advertising?",
        a: "Yes. We run search and LinkedIn campaigns for product categories, capabilities and trade audiences, with landing pages built for RFQ conversion. B2B cycles are longer, so tracking and follow-up matter more than raw click volume.",
      },
      {
        q: "How do we handle trade show follow-up?",
        a: "We can build a simple lead capture and follow-up system so contacts from exhibitions are imported, assigned and followed up with consistent templates. A dedicated campaign landing page can also capture interest before and after the event.",
      },
      {
        q: "Do you provide product photography or video?",
        a: "We plan the required product, factory and process visuals and coordinate with photographers or videographers. Authentic factory footage often performs better than polished stock imagery for B2B buyers.",
      },
    ],
  },
  {
    slug: "startups-saas",
    title: "Startups & SaaS",
    h1: "Product, Website & Growth Support for Startups and SaaS",
    metaTitle: "Startup MVP & SaaS Development | 360 Business Consultants",
    metaDescription:
      "MVP development, SaaS websites, product positioning and launch marketing for founders who need to ship quickly, learn from real users and grow.",
    icon: "rocket",
    summary:
      "Early-stage companies cannot afford to build everything. We help founders define the smallest useful product, launch it quickly and put the positioning, website and acquisition basics in place to learn from real customers.",
    intro: [
      "A startup's first version is a learning tool, not a monument. The goal is to test the riskiest assumptions with real users in weeks, not to spend a year polishing features nobody asked for. We help narrow the product to a focused MVP, choose a stack that will not require an immediate rewrite and ship something users can actually try.",
      "Once the product exists, the market needs to understand it. We build clear product marketing pages, onboarding flows and analytics so you can see where users drop off. SEO and paid experiments then test which channels produce customers at a sensible cost, rather than assuming growth will happen after launch.",
    ],
    problems: [
      {
        title: "MVP scope creep",
        text: "The feature list grows until the launch keeps slipping, and the team runs out of runway before learning anything from users.",
      },
      {
        title: "Unclear positioning",
        text: "The website describes features but not the problem, audience or reason to switch, so visitors do not understand the value quickly.",
      },
      {
        title: "Weak onboarding",
        text: "Users sign up but never reach the first meaningful outcome, so retention looks poor before the product has been given a fair chance.",
      },
      {
        title: "No measurement",
        text: "There is no reliable view of activation, retention or acquisition cost, making it impossible to decide what to improve next.",
      },
    ],
    features: [
      {
        title: "MVP definition",
        text: "A focused scope built around the core value proposition, with explicit decisions about what is deliberately left out of version one.",
      },
      {
        title: "Product development",
        text: "Web or mobile builds using a stack suited to your team, timeline and expected scale, with room to iterate after launch.",
      },
      {
        title: "Product marketing site",
        text: "Landing pages, pricing, feature explanations and clear calls to action that turn interest into trials or demos.",
      },
      {
        title: "Onboarding flows",
        text: "Guided setup, empty states, sample data and first-value moments that help new users reach the point where the product clicks.",
      },
      {
        title: "Billing & subscriptions",
        text: "Plan management, payment integration, invoices and access control, with dunning and upgrade paths where appropriate.",
      },
      {
        title: "Analytics & experiments",
        text: "Event tracking, funnels and dashboards that show activation, retention and conversion, plus structured tests for improvements.",
      },
      {
        title: "Launch marketing",
        text: "SEO foundations, content, paid experiments and outreach assets to find the first repeatable acquisition channel.",
      },
    ],
    services: [
      "custom-software-development",
      "website-development",
      "branding-design",
      "seo-services",
      "business-consulting",
    ],
    faqs: [
      {
        q: "How long does an MVP take?",
        a: "A focused MVP typically takes eight to twelve weeks. The exact timeline depends on the complexity of the core workflow, integrations and whether mobile apps are required. We sequence the build so the core value is usable early.",
      },
      {
        q: "Which tech stack should we choose?",
        a: "We usually recommend a modern JavaScript or Python stack for speed and hiring flexibility, with managed infrastructure to keep early costs low. The decision considers your team's existing skills, expected scale and long-term maintainability, not just developer preference.",
      },
      {
        q: "Do you take equity or invest?",
        a: "No. We work as a paid development and marketing partner. This keeps the relationship focused on delivering the agreed scope and avoids conflicts around ownership or control.",
      },
      {
        q: "Can you continue after the MVP launches?",
        a: "Yes. Many clients continue with iteration, marketing and support. We can work in monthly cycles or defined phases. The code and documentation are yours, so you are free to bring development in-house later.",
      },
      {
        q: "How do you price startup projects?",
        a: "After a short discovery, we provide a fixed scope and price for the MVP, with clear assumptions and change handling. This is usually better for runway than open-ended hourly billing.",
      },
      {
        q: "Do you help with product marketing?",
        a: "Yes. Positioning, website copy, launch assets, SEO foundations and paid experiments can be included. We focus on measuring activation and paid conversion rather than vanity metrics.",
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((industry) => industry.slug === slug);
}

export const industrySlugs = industries.map((industry) => industry.slug);
