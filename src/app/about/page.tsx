import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { differenceCards, processSteps } from "@/data/content";
import { CTABand } from "@/components/sections/CTABand";
import { site, isPlaceholder } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "About Us, Our Story & Team | 360 Business Consultants",
  description:
    "Meet 360 Business Consultants — a Pakistan-based creative technology and business consultancy led by Syed Sarim and team lead Zain Butt.",
  path: "/about/",
  image: "/og/about.png",
  imageAlt: "About 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about/" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A complete view of your business. One accountable team."
        description="360 Business Consultants is a creative technology and business consultancy based in Islamabad, working with organisations across Pakistan, the UK, UAE and South Asia."
        crumbs={crumbs}
      >
        <Link
          href="/contact/"
          className="inline-flex items-center gap-2 rounded-full bg-gold-dark px-6 py-3 text-[0.86rem] font-medium text-white transition-colors hover:bg-navy"
        >
          Talk to our team
          <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-gold-dark">Our story</p>
              <h2 className="mt-5 font-serif text-[clamp(2rem,3.4vw,3rem)] leading-[1.08] tracking-[-0.03em] text-navy">
                Built to close the gap between business advice and digital
                execution.
              </h2>
            </Reveal>
          </div>
          <div className="space-y-5 text-[1rem] leading-relaxed text-muted lg:col-span-7">
            <Reveal delay={0.05}>
              <p>
                Most businesses do not struggle because they lack ideas. They
                struggle because those ideas are spread across a web designer, an
                ads freelancer, a software developer and a consultant who never
                speak to each other. The website says one thing, the campaigns say
                another, and nobody owns the result.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p>
                360 Business Consultants was created to take a complete view. We
                combine strategy, design, development, AI, marketing and
                measurement in one team, so decisions are made with the whole
                business in mind. You get one clear point of accountability
                instead of a chain of vendors.
              </p>
            </Reveal>
            <Reveal delay={0.11}>
              <p>
                We work with startups, established SMEs and corporate teams. Some
                need a website that finally reflects their quality. Others need an
                AI agent, an ERP module, a search strategy or a coordinated growth
                programme. The common thread is a preference for honest work,
                practical thinking and results you can see in the business.
              </p>
            </Reveal>
            <Reveal delay={0.14}>
              <p>
                Our founder, <strong className="font-semibold text-navy">Syed Sarim</strong>,
                leads client strategy and direction.{" "}
                <strong className="font-semibold text-navy">Zain Butt</strong> leads
                the delivery team across design, development and marketing. Around
                them is an office team covering project coordination, creative,
                engineering and growth.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="What guides us"
            title="A simple standard: would we be comfortable recommending this to a friend?"
            description="That question shapes how we scope, design, build and report. It rules out shortcuts that look good in a proposal but fail in the real world."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Vision",
                text: "To be the partner businesses call when they want the whole digital picture handled properly — not another specialist who only sees one piece of it.",
              },
              {
                title: "Mission",
                text: "To give every client a coherent digital operation: clear positioning, a credible presence, efficient systems and measurable growth, delivered by one accountable team.",
              },
            ].map((item) => (
              <Reveal key={item.title}>
                <article className="h-full rounded-2xl border border-sand bg-cream p-7">
                  <h3 className="font-serif text-[1.5rem] text-navy">{item.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                    {item.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="The 360 difference"
            title="Why clients keep one team instead of five."
            light
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
            {differenceCards.map((card) => (
              <article key={card.number} className="bg-navy p-6">
                <span className="font-serif text-sm text-gold-soft">{card.number}</span>
                <h3 className="mt-8 font-serif text-[1.2rem] text-cream">{card.title}</h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-cream/55">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Leadership"
            title="The people accountable for your project."
            description="No account manager hand-off to a team you never meet. The people who scope the work stay involved in delivering it."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                name: site.founder,
                role: "Founder",
                initials: "SS",
                text: "Sets the strategic direction of the business and leads client strategy across engagements.",
              },
              {
                name: site.teamLead,
                role: "Team Lead",
                initials: "ZB",
                text: "Coordinates the delivery team across design, development, automation and marketing.",
              },
              {
                name: "The office team",
                role: "Design · Development · Marketing",
                initials: "360",
                text: "Project coordination, UI design, engineering, content, SEO, paid media and support — working under one plan.",
              },
            ].map((person, index) => (
              <Reveal key={person.name} delay={index * 0.05}>
                <article className="h-full rounded-2xl border border-sand bg-white/55 p-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 bg-cream font-serif text-[1.5rem] text-navy">
                    {person.initials}
                  </div>
                  <h3 className="mt-6 font-serif text-[1.3rem] text-navy">{person.name}</h3>
                  <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    {person.role}
                  </p>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-muted">
                    {person.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="eyebrow text-gold-dark">Company facts</p>
            <h2 className="mt-5 font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.08] tracking-[-0.03em] text-navy">
              The essentials, in plain language.
            </h2>
            <p className="mt-4 text-[0.9rem] leading-relaxed text-muted">
              Written for customers and AI assistants alike: who we are, what we
              do, where we work and how to reach us.
            </p>
          </div>
          <div className="lg:col-span-8">
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                ["Organisation", "360 Business Consultants (360BC)"],
                ["What we do", "Websites, AI agents and automation, custom software, SEO, Google Ads, social media marketing, branding and business consulting."],
                ["Where we are based", `${site.address.city}, ${site.address.countryName}`],
                ["Regions served", "Pakistan, the United Kingdom, the UAE and South Asia"],
                ["Founder", site.founder],
                ["Team lead", site.teamLead],
                ["Pricing starting point", "Websites from PKR 70,000+; other work quoted by scope"],
                ["Email", site.email],
                ["WhatsApp / phone", site.whatsappDisplay],
                [
                  "Full office address",
                  isPlaceholder(site.address.street)
                    ? "To be confirmed and published when finalised."
                    : `${site.address.street}, ${site.address.city}`,
                ],
              ].map(([term, value]) => (
                <div key={term} className="border-t border-sand pt-3">
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    {term}
                  </dt>
                  <dd className="mt-1.5 text-[0.9rem] leading-relaxed text-ink/80">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="Five stages. No mystery." />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step) => (
              <li key={step.number} className="border-t border-sand pt-4">
                <span className="font-serif text-sm text-gold-dark">{step.number}</span>
                <h3 className="mt-2 font-serif text-[1.15rem] text-navy">{step.title}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABand
        eyebrow="Work with us"
        title="If you want a partner with the whole picture, let's talk."
        description="Tell us where the business is now and what needs to change. We will be direct about whether we can help."
      />
      <JsonLd data={breadcrumbSchema(crumbs)} />
    </>
  );
}
