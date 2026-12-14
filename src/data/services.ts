export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  navTitle: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  icon: "globe" | "bot" | "code" | "search" | "target" | "share" | "palette" | "chart";
  summary: string;
  intro: string[];
  includes: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
  stackLabel: string;
  tech: string[];
  industries: string[];
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    navTitle: "Website Design & Development",
    h1: "Website Design & Development in Pakistan",
    metaTitle: "Website Development in Pakistan | 360 Business Consultants",
    metaDescription:
      "Custom website design and development in Pakistan for businesses that need fast, secure, SEO-ready sites that turn visitors into real enquiries.",
    icon: "globe",
    summary:
      "A website is the first meeting most customers have with your business. We design and build fast, secure, mobile-first websites that explain what you do clearly, earn trust quickly and turn visitors into enquiries. Every build includes SEO foundations, analytics and a simple way to update content without calling a developer.",
    intro: [
      "We build marketing websites, corporate sites, e-commerce stores and web applications on modern frameworks. The work starts with your business model, not a template: who buys from you, what they need to see before they make contact, and which pages have to carry the sales conversation. That clarity shapes the sitemap, the copy structure and the design long before development begins.",
      "Design and development happen in the open. You review real screens and a staging site rather than a static picture, and we test speed, accessibility, forms, tracking and every device size that matters to your audience before launch. After handover you get training, documentation and a website your team can actually run.",
    ],
    includes: [
      {
        title: "Discovery & sitemap",
        text: "A short workshop to understand your customers, competitors and goals, followed by a page-by-page sitemap and content plan.",
      },
      {
        title: "Custom design system",
        text: "A brand-aligned interface with reusable components, clear typography and layouts designed around your key conversion points.",
      },
      {
        title: "Mobile-first development",
        text: "Clean, semantic code that works on phones, tablets and desktops, with accessible navigation and forms.",
      },
      {
        title: "Content management",
        text: "A CMS setup so your team can publish pages, posts and images safely without touching code.",
      },
      {
        title: "SEO foundations",
        text: "Unique metadata, headings, schema markup, clean URLs, XML sitemap and redirects prepared for search from day one.",
      },
      {
        title: "Performance engineering",
        text: "Optimised images, caching, compressed assets and minimal JavaScript to keep pages fast on mobile networks.",
      },
      {
        title: "Analytics & tracking",
        text: "GA4, Google Tag Manager and form or WhatsApp conversion events configured and tested before launch.",
      },
      {
        title: "Launch & handover",
        text: "Hosting setup, DNS checks, a launch checklist, a training session and written documentation for your team.",
      },
    ],
    benefits: [
      {
        title: "Clarity for buyers",
        text: "Every page answers a real question and gives visitors an obvious next step, so fewer people leave without getting in touch.",
      },
      {
        title: "Speed that search rewards",
        text: "Fast-loading pages improve both rankings and conversion rates, especially on mobile connections.",
      },
      {
        title: "Easy to maintain",
        text: "Your team can update offers, pages and posts without waiting for a developer or breaking the design.",
      },
      {
        title: "Ready to grow",
        text: "The structure supports new services, locations, languages and integrations instead of needing a rebuild a year later.",
      },
      {
        title: "Measurable from day one",
        text: "Conversion tracking and analytics show which pages and channels produce enquiries, not just traffic.",
      },
    ],
    stackLabel: "Technology we use",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "WordPress",
      "Laravel",
      "Shopify",
      "Node.js",
      "MySQL",
    ],
    industries: [
      "ecommerce",
      "corporate-business",
      "real-estate-construction",
      "hotels-travel-tourism",
      "healthcare-clinics",
    ],
    faqs: [
      {
        q: "How much does a website cost in Pakistan?",
        a: "Our Starter package begins at PKR 70,000 and covers a focused marketing website with the essentials. The final quote depends on the number of pages, features, integrations and content work required. You receive a fixed written scope before we begin, so there are no surprise invoices halfway through.",
      },
      {
        q: "How long does a website project take?",
        a: "Most marketing websites take two to six weeks from kick-off to launch. Larger platforms, e-commerce builds and custom applications take longer. The biggest variable is usually content and feedback speed, so we agree a schedule with clear responsibilities at the start.",
      },
      {
        q: "Will I be able to update the website myself?",
        a: "Yes. We set up a content management system for the pages you will realistically change, then train your team on it. You can edit text, images, blog posts and offers without touching code or risking the layout.",
      },
      {
        q: "Do you handle hosting and domains?",
        a: "We can advise on the right hosting for your needs and deploy the finished site, including shared Hostinger hosting. Hosting and domain fees are paid directly to the provider, so you keep ownership of your accounts.",
      },
      {
        q: "Will the site be SEO-ready?",
        a: "Every build includes the technical foundations: unique titles and descriptions, sensible heading structure, schema, sitemap, redirects and fast pages. Ongoing content and authority work is a separate SEO engagement if you want to compete for competitive keywords.",
      },
      {
        q: "Can you redesign an existing website?",
        a: "Yes. We audit the current site, preserve the pages and rankings that already work, map redirects and migrate content carefully. A redesign is treated as a controlled move, not a fresh start that throws away existing search visibility.",
      },
    ],
    related: ["seo-services", "google-ads-management", "branding-design"],
  },
  {
    slug: "ai-agents-automation",
    title: "AI Agents & Automation",
    navTitle: "AI Agents & Intelligent Automation",
    h1: "AI Agents & Business Automation That Work Like Your Best Team",
    metaTitle: "AI Agents & Automation in Pakistan | 360BC",
    metaDescription:
      "AI agents, support chatbots, lead-qualification bots and WhatsApp automation built for your business, trained on your data and integrated with your CRM.",
    icon: "bot",
    summary:
      "AI agents answer questions, qualify leads and complete routine tasks around the clock, so your team can focus on work that needs a human. We build support assistants, lead-qualification bots and WhatsApp automations that connect to your website, CRM and existing business tools. Every agent is trained on approved information and reviewed before it goes live.",
    intro: [
      "Most businesses lose enquiries in the gap between a message arriving and someone replying. AI agents close that gap without pretending to be human: they answer common questions, collect the details your sales team needs, book appointments and hand over cleanly when a conversation needs a person. The result is faster response times and fewer leads quietly disappearing.",
      "We treat automation as an operations project, not a novelty. Each agent is scoped around specific tasks, given approved sources of truth, tested against real questions and connected only to the systems it needs. You get visibility into conversations, clear escalation rules and a process for improving answers over time.",
    ],
    includes: [
      {
        title: "AI support agent",
        text: "A website assistant that answers product, service, pricing and policy questions from your approved content.",
      },
      {
        title: "Lead qualification bot",
        text: "A guided conversation that captures need, budget, timeline and contact details, then routes qualified leads to the right person.",
      },
      {
        title: "WhatsApp automation",
        text: "Instant replies, catalogue sharing, order updates, appointment booking and follow-ups through the WhatsApp Business API.",
      },
      {
        title: "Knowledge base setup",
        text: "We organise your services, policies and FAQs into a clean, reviewed source the agent can rely on.",
      },
      {
        title: "CRM & calendar integration",
        text: "Leads and conversation summaries flow into your CRM, and bookings appear in the calendar your team already uses.",
      },
      {
        title: "Human handoff",
        text: "Sensitive, complex or high-value conversations are escalated to a person with the full context attached.",
      },
      {
        title: "Conversation analytics",
        text: "Dashboards show volume, common questions, drop-off points and conversion, so the agent improves with evidence.",
      },
      {
        title: "Guardrails & governance",
        text: "Clear limits on what the agent can say, what data it can access and when it must stop and ask a human.",
      },
    ],
    benefits: [
      {
        title: "Reply in seconds",
        text: "Customers get useful answers at any hour, including evenings and weekends, when many enquiries are lost.",
      },
      {
        title: "Less repetitive work",
        text: "Your team stops copying the same answers and spends its time on consultations, quotes and closing.",
      },
      {
        title: "Consistent answers",
        text: "Every customer receives the same accurate information instead of a version that depends on who is available.",
      },
      {
        title: "Better lead data",
        text: "Qualification happens before a human gets involved, so sales conversations start with context.",
      },
      {
        title: "Scale without chaos",
        text: "Handle more conversations during campaigns and peak seasons without hiring overnight or lowering response quality.",
      },
    ],
    stackLabel: "Platforms & tools",
    tech: [
      "OpenAI",
      "Node.js",
      "Python",
      "WhatsApp Business API",
      "n8n",
      "Make",
      "Zapier",
      "HubSpot",
      "Zoho",
      "PostgreSQL",
    ],
    industries: [
      "ecommerce",
      "restaurants-food",
      "healthcare-clinics",
      "education-institutes",
      "real-estate-construction",
      "startups-saas",
    ],
    faqs: [
      {
        q: "Do you build AI chatbots for WhatsApp?",
        a: "Yes. We build WhatsApp agents for FAQs, product discovery, order status, appointment booking and lead capture. They run on the official WhatsApp Business API and can hand the conversation to your team at any point.",
      },
      {
        q: "Can the agent answer in Urdu or Roman Urdu?",
        a: "It can be configured for English, Urdu and Roman Urdu, depending on how your customers write. We test the tone and accuracy with sample conversations and keep your team in the loop before enabling a new language.",
      },
      {
        q: "Will an AI agent replace my staff?",
        a: "The goal is to remove repetitive work, not people. Agents handle first responses, routine questions and data capture; your team handles advice, negotiation and anything sensitive. Most clients use automation to protect service quality as volume grows.",
      },
      {
        q: "Is our business data safe?",
        a: "We limit the agent to the sources and systems it needs, avoid exposing sensitive records, and agree retention and access rules with you. Where a provider processes data, we document that in your privacy policy and configuration.",
      },
      {
        q: "How long does it take to launch an AI agent?",
        a: "A focused website or WhatsApp agent typically takes two to four weeks. Complex multi-channel setups with CRM, payments and custom integrations take longer. Discovery, content review and testing usually determine the timeline.",
      },
      {
        q: "How is the cost of an AI agent decided?",
        a: "Cost depends on the channels, number of tasks, integrations and content volume. We scope the work after a short discovery call and quote a fixed build fee plus any ongoing platform usage costs paid directly to providers.",
      },
    ],
    related: ["custom-software-development", "website-development", "business-consulting"],
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    navTitle: "Software, ERP/CRM & Mobile Apps",
    h1: "Custom Software, ERP & CRM Development",
    metaTitle: "Custom Software & ERP Development | 360 Business Consultants",
    metaDescription:
      "Custom software, ERP and CRM development, internal dashboards, customer portals and mobile apps built around the way your business actually works.",
    icon: "code",
    summary:
      "Off-the-shelf tools only take you so far. When spreadsheets and disconnected apps slow the business down, we design custom software that fits the way your team actually works — from internal dashboards and CRM or ERP modules to customer-facing portals and mobile apps.",
    intro: [
      "Growing businesses often end up with the same set of problems: the same customer data in three places, reports assembled by hand, approvals stuck in WhatsApp, and a team that spends more time updating systems than serving clients. Custom software fixes the workflow itself instead of forcing people to work around a tool.",
      "We start with process mapping and a short discovery phase, then build in milestones so you can see and use working software early. Security, permissions and data ownership are decided upfront. The code and infrastructure are documented and handed over to you, with support available if you want us to keep improving it.",
    ],
    includes: [
      {
        title: "Workflow discovery",
        text: "We map how work actually moves through your business, identify bottlenecks and agree the smallest valuable first release.",
      },
      {
        title: "ERP & CRM modules",
        text: "Customer records, sales pipelines, inventory, invoicing, HR and approvals built around your existing processes.",
      },
      {
        title: "Dashboards & reporting",
        text: "Live operational dashboards and scheduled reports that replace manual spreadsheets and conflicting numbers.",
      },
      {
        title: "Customer portals",
        text: "Secure self-service areas for orders, documents, support tickets, subscriptions or project updates.",
      },
      {
        title: "Mobile apps",
        text: "Cross-platform iOS and Android apps for field teams, customers or delivery operations, sharing one backend.",
      },
      {
        title: "Integrations & APIs",
        text: "Connections to payments, accounting, e-commerce, WhatsApp, email and third-party systems you already use.",
      },
      {
        title: "Roles & security",
        text: "Role-based access, audit trails, backups and secure authentication appropriate to the sensitivity of your data.",
      },
      {
        title: "QA & deployment",
        text: "Test plans, staging environments, data migration, staff training and a documented production launch.",
      },
    ],
    benefits: [
      {
        title: "Built for your process",
        text: "No more changing how you work to satisfy a generic tool. The software follows your real workflow and exceptions.",
      },
      {
        title: "Fewer manual steps",
        text: "Data enters once, approvals move automatically and reports update themselves, freeing hours every week.",
      },
      {
        title: "A single source of truth",
        text: "Sales, operations and finance work from the same records, so decisions stop being based on conflicting spreadsheets.",
      },
      {
        title: "Room to scale",
        text: "The system can grow with new branches, teams, products and integrations without another round of disconnected tools.",
      },
      {
        title: "You own the asset",
        text: "Code, documentation and infrastructure are handed over to your business, with no locked-in dependency on us.",
      },
    ],
    stackLabel: "Technology we use",
    tech: [
      "Next.js",
      "React",
      "Node.js",
      "Python / Django",
      "Laravel",
      ".NET",
      "Flutter",
      "React Native",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Docker",
    ],
    industries: [
      "manufacturing-export",
      "corporate-business",
      "healthcare-clinics",
      "education-institutes",
      "startups-saas",
      "real-estate-construction",
    ],
    faqs: [
      {
        q: "Should we build custom software or buy an off-the-shelf product?",
        a: "Buy when your process is standard and the tool fits most of your needs. Build when the workflow is a genuine competitive advantage, when integration costs are high, or when subscription and customisation costs keep growing. We will tell you honestly if a ready-made product is the better decision.",
      },
      {
        q: "How long does custom software take?",
        a: "A focused internal tool or MVP typically takes eight to sixteen weeks. Larger ERP or multi-portal systems are delivered in phases over several months. We define a first release that delivers value early instead of waiting a year for a big-bang launch.",
      },
      {
        q: "Can it connect to our existing systems?",
        a: "Yes, where those systems expose an API or a supported import method. We integrate payments, accounting software, e-commerce platforms, CRMs, messaging channels and legacy databases, and document every connection.",
      },
      {
        q: "Who owns the code?",
        a: "You do. On final payment and handover, the source code, database structure and deployment documentation belong to your business. We can continue as your development partner, but you are not locked in.",
      },
      {
        q: "Do you provide maintenance after launch?",
        a: "Yes. We offer support and improvement retainers covering monitoring, fixes, updates and small enhancements. The level is agreed after launch so you pay for the support you actually need.",
      },
      {
        q: "How do you price a custom build?",
        a: "After discovery we provide a written scope with milestones and a fixed price for each phase. Change requests are quoted transparently. This keeps budget predictable while allowing the product to evolve as you learn from real users.",
      },
    ],
    related: ["ai-agents-automation", "website-development", "business-consulting"],
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    navTitle: "Search Engine Optimisation",
    h1: "SEO Services That Turn Search Demand Into Enquiries",
    metaTitle: "SEO Services in Pakistan | 360 Business Consultants",
    metaDescription:
      "Technical SEO, on-page optimisation, local SEO and content strategy for Pakistani businesses that want compounding organic enquiries, not vanity rankings.",
    icon: "search",
    summary:
      "SEO is how customers find you when they are already searching for what you sell. We fix the technical foundations, improve the pages that should rank, build locally relevant content and report on the enquiries the work produces — not just positions in a screenshot.",
    intro: [
      "Search engines are a demand channel: someone types a problem, a product or a city, and the results decide where they go next. Our work focuses on the searches that can realistically produce customers for your business, then makes your pages the most useful and credible answer for those searches.",
      "A typical engagement covers three layers. Technical work removes obstacles to crawling and speed. On-page work sharpens intent, structure and content. Authority work earns relevant links and local citations. Results build over months rather than days, so we agree expectations, measurement and reporting before the first invoice.",
    ],
    includes: [
      {
        title: "Technical audit",
        text: "Crawlability, indexing, site speed, mobile usability, duplicate content, broken links, redirects and structured data reviewed and fixed.",
      },
      {
        title: "Keyword & intent mapping",
        text: "Research into what your customers search, how those queries differ by intent, and which pages should own each topic.",
      },
      {
        title: "On-page optimisation",
        text: "Titles, descriptions, headings, internal links, image alt text and content structure aligned with search intent.",
      },
      {
        title: "Local SEO",
        text: "Google Business Profile optimisation, local landing pages, consistent business details and location-specific content.",
      },
      {
        title: "Content strategy",
        text: "A prioritised editorial plan covering service, industry, comparison and question-led content that supports buying decisions.",
      },
      {
        title: "Internal linking",
        text: "A deliberate link architecture that connects services, industries, locations and articles so important pages gain strength.",
      },
      {
        title: "Schema & rich results",
        text: "Organization, Service, FAQ, Breadcrumb and Article markup implemented correctly and validated.",
      },
      {
        title: "Reporting & reviews",
        text: "Monthly reporting on rankings, traffic, conversions and work completed, with a clear plan for the next month.",
      },
    ],
    benefits: [
      {
        title: "Compounding enquiries",
        text: "Content and authority assets keep working after the month ends, unlike paid ads that stop when the budget stops.",
      },
      {
        title: "Lower dependency on ads",
        text: "A balanced search presence reduces the cost of acquiring every customer through paid clicks.",
      },
      {
        title: "Trust before contact",
        text: "Useful pages and a well-structured site make your business look credible before a customer ever speaks to you.",
      },
      {
        title: "Visibility where it matters",
        text: "Local and service-specific pages help you appear for the searches your actual buyers use in your actual markets.",
      },
      {
        title: "Decisions from data",
        text: "Search Console, analytics and conversion data show what is working instead of relying on opinion.",
      },
    ],
    stackLabel: "Tools we use",
    tech: [
      "Google Search Console",
      "GA4",
      "Google Tag Manager",
      "Ahrefs",
      "Semrush",
      "Screaming Frog",
      "Looker Studio",
      "PageSpeed Insights",
    ],
    industries: [
      "corporate-business",
      "ecommerce",
      "real-estate-construction",
      "healthcare-clinics",
      "education-institutes",
      "manufacturing-export",
    ],
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can improve crawling and speed within weeks. Meaningful ranking and traffic movement usually appears in three to six months, with stronger results from six to twelve months. Competitive niches take longer. Anyone promising page one in thirty days is not being honest about how search works.",
      },
      {
        q: "How much do SEO services cost?",
        a: "We quote a monthly retainer based on the size of the site, competition and scope of content and technical work. A small local site needs a very different engagement from a national e-commerce store. You receive a written scope and deliverables before starting.",
      },
      {
        q: "Do you guarantee number one rankings?",
        a: "No, and no credible agency can. We control the quality of the work, the technical health of the site and the usefulness of the content. Google controls rankings. We commit to a clear process, transparent reporting and honest recommendations.",
      },
      {
        q: "Can you do local SEO for a single city?",
        a: "Yes. Local engagements cover your Google Business Profile, citations, reviews process, location pages and locally relevant content. We can focus on one city or build a structured multi-city presence where it genuinely serves customers.",
      },
      {
        q: "Do you write the content as well?",
        a: "Yes. Content strategy and writing can be included in the retainer. Every article is written for the reader first, with the target query and internal links planned in advance. We do not publish thin pages just to fill a calendar.",
      },
      {
        q: "Can you improve SEO without a full redesign?",
        a: "Often, yes. If the site structure and platform are sound, we can improve titles, content, internal links, speed and schema without a rebuild. If the foundation is the problem, we will explain what must change and prioritise the highest-impact fixes.",
      },
    ],
    related: ["google-ads-management", "website-development", "social-media-marketing"],
  },
  {
    slug: "google-ads-management",
    title: "Google Ads Management",
    navTitle: "Google Ads Management",
    h1: "Google Ads Management Built Around Real Enquiries",
    metaTitle: "Google Ads Management in Pakistan | 360 Business Consultants",
    metaDescription:
      "Google Ads management in Pakistan — Search, Performance Max, remarketing and conversion tracking built to show which campaigns produce real enquiries.",
    icon: "target",
    summary:
      "Google Ads puts your business in front of people with active intent, but only if the account is structured around profitable searches. We build and manage campaigns with tight targeting, honest reporting and conversion tracking that shows which keywords actually produce enquiries.",
    intro: [
      "A Google Ads account can burn budget quickly if it chases broad traffic instead of qualified buyers. We start with your margins, service area and sales process, then choose the campaign types and keywords that can realistically produce enquiries at a sensible cost. Negative keywords, match types and landing pages get as much attention as bids.",
      "You get a transparent account you own, with conversion tracking that connects clicks to form submissions, calls and WhatsApp messages. Reports explain what changed, what it cost and what we recommend next — in business language, not a wall of impressions.",
    ],
    includes: [
      {
        title: "Account audit",
        text: "A review of structure, wasted spend, tracking accuracy, landing pages and search terms, whether you are starting fresh or taking over.",
      },
      {
        title: "Keyword & competitor research",
        text: "High-intent keyword groups, competitor ad review, geographic targeting and negative keyword lists built before launch.",
      },
      {
        title: "Campaign structure",
        text: "Search, Performance Max, shopping and remarketing campaigns organised by service, location and budget.",
      },
      {
        title: "Ad copy & assets",
        text: "Responsive search ads, sitelinks, callouts, structured snippets and image assets written to match search intent.",
      },
      {
        title: "Landing pages",
        text: "Conversion-focused pages or forms built for the campaign, with fast load times and message match.",
      },
      {
        title: "Conversion tracking",
        text: "GA4, Google Tag Manager and Google Ads conversions configured for forms, calls, WhatsApp and purchases.",
      },
      {
        title: "Bid & budget management",
        text: "Ongoing search term reviews, bid adjustments, budget pacing and experiments to improve cost per enquiry.",
      },
      {
        title: "Reporting & calls",
        text: "Monthly performance reports plus a review call to discuss results, learnings and the next month's priorities.",
      },
    ],
    benefits: [
      {
        title: "Reach active buyers",
        text: "Your ads appear when someone is already searching for the service, rather than interrupting people who are not interested.",
      },
      {
        title: "Control and clarity",
        text: "Budgets, geography, schedule and messaging are yours to direct, with full visibility into where spend goes.",
      },
      {
        title: "Faster than organic",
        text: "Ads can generate enquiries within days while SEO compounds in the background, giving you useful market data early.",
      },
      {
        title: "Remarketing built in",
        text: "People who visited but did not enquire can be re-engaged with relevant messaging instead of being lost.",
      },
      {
        title: "Accountable reporting",
        text: "Conversions and cost per enquiry keep the conversation focused on business outcomes, not clicks.",
      },
    ],
    stackLabel: "Platforms we use",
    tech: [
      "Google Ads",
      "Google Merchant Center",
      "GA4",
      "Google Tag Manager",
      "Looker Studio",
      "Google Search Console",
    ],
    industries: [
      "ecommerce",
      "real-estate-construction",
      "healthcare-clinics",
      "education-institutes",
      "hotels-travel-tourism",
      "interiors-flooring-retail",
    ],
    faqs: [
      {
        q: "How much should we spend on Google Ads?",
        a: "It depends on your market, competition and how many enquiries you need. We recommend a starting budget after reviewing keyword costs and your sales capacity, then adjust based on early data. Ad spend is paid directly to Google; our management fee is separate and agreed in advance.",
      },
      {
        q: "How quickly will Google Ads produce leads?",
        a: "Search campaigns can start producing clicks within days of launch. Reliable cost-per-enquiry data usually needs two to four weeks. We use that early period to remove irrelevant search terms and improve the landing experience before scaling budget.",
      },
      {
        q: "Do you manage existing Google Ads accounts?",
        a: "Yes. We audit the account first, identify wasted spend and tracking gaps, and either restructure or optimise what exists. You keep ownership and admin access to the account at all times.",
      },
      {
        q: "Is the ad budget included in your fee?",
        a: "No. Your ad budget goes directly to Google. Our fee covers strategy, setup, management, creative, tracking and reporting. Keeping the two separate makes it easy to see exactly what you are paying for.",
      },
      {
        q: "Do you build the landing pages too?",
        a: "Yes. We can build dedicated landing pages designed for the campaign's promise and audience. If you already have pages, we review and improve load speed, clarity and form completion rather than sending paid traffic to a weak page.",
      },
      {
        q: "How do you measure conversions?",
        a: "We track form submissions, phone clicks, WhatsApp clicks and purchases through Google Tag Manager and GA4, then import the meaningful ones into Google Ads. You can see which campaigns, keywords and ads produce actual enquiries.",
      },
    ],
    related: ["seo-services", "social-media-marketing", "website-development"],
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    navTitle: "Meta/Social Ads & Social Media",
    h1: "Social Media & Meta Ads Marketing That Builds Demand",
    metaTitle: "Social Media & Meta Ads Marketing | 360 Business Consultants",
    metaDescription:
      "Meta and social media marketing with strategy, creative, copy and paid campaigns that build a consistent brand and a clear route from attention to enquiry.",
    icon: "share",
    summary:
      "Social platforms are where attention lives; your job is to turn some of it into demand. We plan, produce and manage Meta and social campaigns — creative, copy, targeting and reporting — with a consistent brand presence and a clear route from post to enquiry.",
    intro: [
      "Posting without a plan creates activity, not business results. We start with the audience, the offer and the buying journey, then build a content mix that earns attention and a paid strategy that puts the right message in front of the right people. Organic builds credibility; paid accelerates reach.",
      "Creative is the biggest variable in social performance, so it gets proper attention. We produce brand-consistent graphics and short-form edits, write clear hooks and test variations rather than guessing. Monthly reporting connects reach and engagement to enquiries and sales where tracking allows.",
    ],
    includes: [
      {
        title: "Strategy & content calendar",
        text: "Audience research, content pillars, posting cadence and a monthly calendar mapped to offers and seasons.",
      },
      {
        title: "Creative production",
        text: "On-brand graphics, carousels and short-form video edits designed for each platform's format.",
      },
      {
        title: "Copywriting",
        text: "Captions, hooks, calls to action and ad copy written in your brand voice and matched to the audience.",
      },
      {
        title: "Meta advertising",
        text: "Facebook and Instagram campaigns for awareness, lead generation, messages, traffic and sales.",
      },
      {
        title: "Audience & retargeting",
        text: "Interest, location and lookalike audiences plus retargeting sequences for people who already engaged.",
      },
      {
        title: "Community management",
        text: "Comment and message response guidelines so enquiries get a timely, on-brand reply.",
      },
      {
        title: "Landing & lead capture",
        text: "Lead forms, WhatsApp flows or landing pages that turn social interest into a contactable lead.",
      },
      {
        title: "Reporting & optimisation",
        text: "Monthly reports on reach, engagement, leads and cost per result, with creative learnings carried forward.",
      },
    ],
    benefits: [
      {
        title: "Stay visible",
        text: "Consistent, useful content keeps your business in front of customers between purchases and reduces reliance on search alone.",
      },
      {
        title: "Precise targeting",
        text: "Paid social lets you reach specific locations, interests and behaviours instead of broadcasting to everyone.",
      },
      {
        title: "Creative testing",
        text: "Multiple hooks and formats reveal what your audience responds to, improving performance over time.",
      },
      {
        title: "Retargeting momentum",
        text: "Warm audiences who watched, visited or engaged can be re-engaged with a relevant next step.",
      },
      {
        title: "A consistent brand",
        text: "A shared visual and verbal system makes every post recognisable and builds trust across touchpoints.",
      },
    ],
    stackLabel: "Platforms we use",
    tech: ["Meta Ads Manager", "Instagram", "Facebook", "LinkedIn", "WhatsApp Business", "GA4"],
    industries: [
      "ecommerce",
      "restaurants-food",
      "real-estate-construction",
      "interiors-flooring-retail",
      "hotels-travel-tourism",
      "healthcare-clinics",
    ],
    faqs: [
      {
        q: "Which social platforms do you manage?",
        a: "Meta platforms — Facebook and Instagram — are the core for most consumer businesses. We also manage LinkedIn for B2B and consider TikTok where the audience genuinely fits. We recommend channels based on where your customers spend time, not on what is trending.",
      },
      {
        q: "Do you create the content or do we?",
        a: "We can do either or a mix. Our team produces graphics, carousels, captions and short-form video edits from your footage. Full photo or video shoots are arranged separately if required. Your team can also supply raw material for us to shape.",
      },
      {
        q: "Is the ad budget included?",
        a: "No. Ad spend is paid directly to Meta or the platform. Our fee covers strategy, creative, copy, campaign management and reporting. Keeping them separate gives you full transparency and control over spend.",
      },
      {
        q: "How often will you post?",
        a: "Cadence is agreed around your capacity and goals, typically a few quality posts per week rather than daily filler. Consistency matters more than volume. The calendar is shared in advance for approval.",
      },
      {
        q: "How do you report results?",
        a: "You receive a monthly report covering reach, engagement, followers, leads and cost per result, plus what we tested and what we recommend next. Where tracking allows, we connect social leads to actual enquiries and sales.",
      },
      {
        q: "Can you run ads without managing organic content?",
        a: "Yes, though the two work better together. Paid campaigns perform more strongly when the profile looks active and credible. We can manage ads only, or combine paid and organic into one monthly engagement.",
      },
    ],
    related: ["branding-design", "google-ads-management", "seo-services"],
  },
  {
    slug: "branding-design",
    title: "Branding & Creative Design",
    navTitle: "Branding & Creative Design",
    h1: "Branding & Design That Makes Your Business Unmistakable",
    metaTitle: "Branding & Design Services | 360 Business Consultants",
    metaDescription:
      "Brand strategy, logo design, visual identity, guidelines and marketing templates that make your business look as credible as it is — and stay consistent.",
    icon: "palette",
    summary:
      "A brand is the sum of every impression your business makes. We build coherent identities — name, logo, colour, type, voice and the templates your team uses every day — so the business looks as credible as it actually is.",
    intro: [
      "Design is not decoration. It is how a customer decides, in seconds, whether you look established, trustworthy and relevant. We begin with positioning: who you serve, what you stand for and what makes you different. Only then do we translate that into a visual and verbal system.",
      "The outcome is practical. You receive source files, clear usage guidelines and ready-to-use templates for the channels you actually operate. Your team can produce consistent material without reinventing the wheel, and every new campaign builds on the same recognisable identity.",
    ],
    includes: [
      {
        title: "Brand discovery",
        text: "Workshops and interviews to clarify positioning, audience, personality and the story the brand needs to tell.",
      },
      {
        title: "Naming & messaging",
        text: "Naming, tagline and key message development where needed, with checks for availability and suitability.",
      },
      {
        title: "Logo & identity",
        text: "Primary logo, secondary marks, icon and favicon, designed to work at every size and in every context.",
      },
      {
        title: "Colour & typography",
        text: "A considered palette and type system with accessible contrast and clear rules for use.",
      },
      {
        title: "Brand guidelines",
        text: "A practical document covering logo use, spacing, colour values, typography, imagery and tone of voice.",
      },
      {
        title: "Marketing collateral",
        text: "Business cards, letterheads, brochures, proposal templates, presentation decks and signage.",
      },
      {
        title: "Social templates",
        text: "Editable post, story and carousel templates that keep daily content on-brand without a designer.",
      },
      {
        title: "Packaging & retail",
        text: "Packaging, labels and in-store material for food, retail and product businesses where relevant.",
      },
    ],
    benefits: [
      {
        title: "Instant credibility",
        text: "A coherent identity signals that the business is organised and serious before a single word is read.",
      },
      {
        title: "Real differentiation",
        text: "Clear positioning and a distinctive look help you stand apart from competitors using the same stock templates.",
      },
      {
        title: "Consistency everywhere",
        text: "Guidelines and templates stop the brand drifting between staff, freelancers and agencies.",
      },
      {
        title: "Faster marketing",
        text: "Ready-made systems reduce the time and cost of producing every future campaign or document.",
      },
      {
        title: "Premium positioning",
        text: "Thoughtful design supports higher prices by making the perceived value match the actual quality.",
      },
    ],
    stackLabel: "Design tools",
    tech: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "After Effects"],
    industries: [
      "restaurants-food",
      "interiors-flooring-retail",
      "hotels-travel-tourism",
      "healthcare-clinics",
      "startups-saas",
      "corporate-business",
    ],
    faqs: [
      {
        q: "Can we get just a logo?",
        a: "Yes, a logo-only engagement is possible. We still ask enough questions to understand positioning and context, because a mark designed in isolation rarely serves the business well. Most clients get more value from a small identity system covering logo, colour, type and templates.",
      },
      {
        q: "How long does branding take?",
        a: "A focused identity typically takes two to four weeks. Naming, extensive collateral or packaging can extend the timeline. We agree the deliverables and review points before starting so expectations are clear.",
      },
      {
        q: "Do we own the final files?",
        a: "Yes. On completion you receive final logo files, editable source files where agreed, and the brand guidelines. Ownership transfers to your business when the project is paid in full.",
      },
      {
        q: "Can you refresh our brand without losing recognition?",
        a: "Yes. An evolution keeps the equity you have built — recognisable elements, colours or the core mark — while improving clarity and consistency. We audit what customers recognise before deciding what to keep and what to change.",
      },
      {
        q: "Do you handle printing?",
        a: "We prepare print-ready files with the correct specifications and can coordinate with your printer. Printing costs are paid directly to the printer, so you keep control of quantity and supplier choice.",
      },
      {
        q: "Will the brand work on our website and social media?",
        a: "It is designed to. We create digital-first assets and templates for the website, social profiles and campaigns, and can implement the identity directly on a new or existing website.",
      },
    ],
    related: ["social-media-marketing", "website-development", "business-consulting"],
  },
  {
    slug: "business-consulting",
    title: "Business Consulting",
    navTitle: "Business Consulting & Strategy",
    h1: "Business Consulting for Clearer Decisions and Profitable Growth",
    metaTitle: "Business Consulting & Strategy | 360 Business Consultants",
    metaDescription:
      "Business consulting for owners and leadership teams — positioning, pricing, sales process, digital roadmap and reporting that turn effort into profitable growth.",
    icon: "chart",
    summary:
      "Growth problems are rarely only marketing problems. We help owners and leadership teams clarify the model, prioritise the right opportunities and put simple operating systems in place — pricing, sales process, reporting and digital investment — so effort turns into profit.",
    intro: [
      "Most businesses do not need a hundred-page strategy document. They need an honest diagnosis of what is holding growth back, a short list of decisions to make, and a practical plan someone can execute. Our consulting work is built around that principle.",
      "Engagements are direct and collaborative. We review your numbers, talk to the people doing the work, examine competitors and map the customer journey. Then we facilitate the decisions, document the plan and support implementation — whether that means a new website, a sales process, a pricing change or a better reporting rhythm.",
    ],
    includes: [
      {
        title: "Business diagnostic",
        text: "A structured review of revenue, margins, customers, operations and marketing to identify the real constraints on growth.",
      },
      {
        title: "Market & competitor review",
        text: "Competitor positioning, pricing, offers and digital presence analysed to find gaps and realistic opportunities.",
      },
      {
        title: "Positioning & pricing",
        text: "Clarify who you serve, why you are chosen and how your pricing should reflect the value you deliver.",
      },
      {
        title: "Sales process design",
        text: "Enquiry handling, qualification, follow-up and proposal steps documented so leads are not lost to inconsistency.",
      },
      {
        title: "Digital roadmap",
        text: "A prioritised plan connecting website, SEO, ads, content and automation to revenue rather than activity.",
      },
      {
        title: "Operations & reporting",
        text: "Simple KPIs, dashboards and meeting rhythms that keep the team accountable without adding bureaucracy.",
      },
      {
        title: "Team alignment",
        text: "Workshops to agree priorities, responsibilities and how progress will be measured across departments.",
      },
      {
        title: "Implementation support",
        text: "Ongoing guidance while the plan is executed, with adjustments based on what the data shows.",
      },
    ],
    benefits: [
      {
        title: "Clarity on priorities",
        text: "Stop spreading effort across everything and focus on the few changes with the highest commercial impact.",
      },
      {
        title: "Better margins",
        text: "Positioning, pricing and process improvements can raise profitability without simply adding more customers.",
      },
      {
        title: "Aligned leadership",
        text: "A shared plan and set of numbers reduce internal disagreement about what the business should do next.",
      },
      {
        title: "Smarter digital spend",
        text: "Marketing and technology investment is tied to a clear business case instead of following trends.",
      },
      {
        title: "An executable plan",
        text: "You leave with documented decisions, owners and timelines — not a document that sits unread.",
      },
    ],
    stackLabel: "Frameworks & tools",
    tech: [
      "Business Model Canvas",
      "SWOT analysis",
      "OKRs",
      "KPI dashboards",
      "Customer journey mapping",
      "Financial modelling",
    ],
    industries: [
      "corporate-business",
      "startups-saas",
      "manufacturing-export",
      "real-estate-construction",
      "healthcare-clinics",
    ],
    faqs: [
      {
        q: "How is consulting different from hiring an agency?",
        a: "An agency typically executes a defined service such as SEO or web development. Consulting looks at the whole business, decides what should be done and why, then either guides your team or brings in execution support. The two can work together.",
      },
      {
        q: "How long does a consulting engagement last?",
        a: "A focused diagnostic and roadmap usually takes two to four weeks. Implementation support can continue monthly or quarterly depending on the plan. We define the outcome and duration upfront rather than leaving it open-ended.",
      },
      {
        q: "Do you work with small businesses?",
        a: "Yes, provided the owner is ready to make decisions and share the information needed for an honest diagnosis. Smaller businesses often benefit most because a few focused changes can have a large relative impact.",
      },
      {
        q: "Will our information stay confidential?",
        a: "Yes. We treat financial, customer and operational information as confidential and will sign a non-disclosure agreement where required. Access to systems is limited to what the engagement needs.",
      },
      {
        q: "Do you help implement the plan?",
        a: "Yes. We can support implementation through our own web, software, SEO, ads and automation teams, or work alongside your existing providers. The aim is a plan that actually happens, not a report that sits in a drawer.",
      },
      {
        q: "How is consulting priced?",
        a: "We quote a fixed fee for diagnostics and roadmaps based on scope, and a monthly or milestone fee for ongoing implementation support. There are no vague hourly surprises; the deliverables and cost are agreed in writing before work begins.",
      },
    ],
    related: ["seo-services", "website-development", "custom-software-development"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export const serviceSlugs = services.map((service) => service.slug);
