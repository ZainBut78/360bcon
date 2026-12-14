import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Heart, Lightbulb, Users } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { site } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers & Jobs | 360 Business Consultants",
  description:
    "Work on websites, AI and growth with a small, accountable team. Learn how 360 Business Consultants hires and send a speculative application to our Islamabad team.",
  path: "/careers/",
  image: "/og/careers.png",
  imageAlt: "Careers at 360 Business Consultants",
});

const crumbs = [
  { name: "Home", href: "/" },
  { name: "Careers", href: "/careers/" },
];

const values = [
  {
    icon: Lightbulb,
    title: "Think in outcomes",
    text: "The deliverable matters less than what changes for the client. We want people who ask why before how.",
  },
  {
    icon: Users,
    title: "Communicate plainly",
    text: "Clear writing, honest updates and no jargon used to hide uncertainty. Clients should always know where things stand.",
  },
  {
    icon: Heart,
    title: "Own the work",
    text: "Take responsibility for quality, flag problems early and finish what you start. We are a small team, so ownership is not optional.",
  },
];

const roles = [
  {
    title: "Frontend / Full-stack Developer",
    type: "Full-time · Islamabad or remote",
    text: "React, Next.js and TypeScript experience. You will build marketing sites, dashboards and integrations with an eye for performance and accessibility.",
  },
  {
    title: "SEO & Content Specialist",
    type: "Full-time · Islamabad or remote",
    text: "You can research a market, write clearly and connect technical SEO to commercial outcomes. Experience with local SEO is a plus.",
  },
  {
    title: "UI/UX Designer",
    type: "Full-time or contract · Remote",
    text: "Strong typography, layout and systems thinking. You are comfortable designing in Figma and working closely with developers.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do work that matters, with people who care how it is done."
        description="We are a small, hands-on team in Islamabad building websites, AI systems and growth programmes for businesses in Pakistan, the UK and the UAE. If you care about craft and outcomes, we should talk."
        crumbs={crumbs}
      >
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent("Application — 360 Business Consultants")}`}
          className="inline-flex items-center gap-2 rounded-full bg-gold-dark px-6 py-3 text-[0.86rem] font-medium text-white transition-colors hover:bg-navy"
        >
          Send your CV
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </PageHero>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why join"
              title="Small team. Real ownership. Work you can point to."
              description="You will not be one of fifty people on a single account. You will see the brief, influence the approach and learn from the result."
            />
          </div>
          <div className="space-y-5 text-[1rem] leading-relaxed text-muted lg:col-span-7">
            <Reveal>
              <p>
                Agency work can be hollow: endless revisions, unclear goals and no
                connection to whether the client&apos;s business actually improved. We
                try to run the opposite. Every project has a defined problem, a
                clear owner and a review of what worked.
              </p>
              <p className="mt-4">
                That means the work is demanding, but it is also honest. You will
                be expected to think, communicate and take responsibility — and you
                will get direct exposure to clients, decisions and outcomes rather
                than a narrow slice of production.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-cream lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="How we work"
            title="Three standards we hire for."
            light
          />
          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article key={value.title} className="bg-navy p-7">
                  <Icon size={24} strokeWidth={1.4} className="text-gold-soft" aria-hidden="true" />
                  <h3 className="mt-8 font-serif text-[1.3rem] text-cream">{value.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-cream/55">
                    {value.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading
            eyebrow="Current openings"
            title="Roles we are actively considering."
            description="These are the areas where we most often need help. If you are strong in one of them — or in something adjacent — send a speculative application."
          />
          <div className="mt-10 divide-y divide-sand border-y border-sand">
            {roles.map((role, index) => (
              <Reveal key={role.title} delay={index * 0.04}>
                <article className="grid gap-3 py-6 sm:grid-cols-12 sm:items-start sm:gap-6">
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-[1.3rem] leading-snug text-navy">
                      {role.title}
                    </h3>
                    <p className="mt-1 text-[0.72rem] uppercase tracking-[0.12em] text-gold-dark">
                      {role.type}
                    </p>
                  </div>
                  <p className="text-[0.9rem] leading-relaxed text-muted sm:col-span-6">
                    {role.text}
                  </p>
                  <div className="sm:col-span-2 sm:text-right">
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(`Application — ${role.title}`)}`}
                      className="inline-flex items-center gap-1.5 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-gold-dark transition-colors hover:text-navy"
                    >
                      Apply
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[0.85rem] leading-relaxed text-muted">
            Don&apos;t see your role? Send a short note about what you do and one example
            of your work. We keep strong applications on file and reach out when a
            fit appears.
          </p>
        </div>
      </section>

      <section className="bg-cream-deep py-20 lg:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="How to apply"
              title="A simple, respectful process."
              description="No five-stage marathon. We want enough information to judge fit, then a real conversation."
            />
          </div>
          <div className="lg:col-span-7">
            <ol className="space-y-5">
              {[
                {
                  title: "Send your CV and a short note",
                  text: "Tell us what you do, what you want to learn and why this team. Link to work you are proud of — quality over quantity.",
                },
                {
                  title: "A first conversation",
                  text: "A 30-minute call about your experience, how you think and what you are looking for. You can ask us anything too.",
                },
                {
                  title: "A practical exercise",
                  text: "A small, time-boxed task relevant to the role. We do not ask for free production work; the exercise is scoped for assessment.",
                },
                {
                  title: "Decision and references",
                  text: "We give a clear answer and explain it. If it is a yes, we discuss terms, start date and the first month's plan.",
                },
              ].map((step, index) => (
                <li key={step.title} className="flex gap-4 border-t border-sand pt-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 font-serif text-[0.8rem] text-gold-dark">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.15rem] text-navy">{step.title}</h3>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-cream py-12">
        <div className="container-x flex flex-col gap-4 rounded-2xl border border-sand bg-white/50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <h2 className="font-serif text-[1.3rem] text-navy">
              Ready to apply, or just curious?
            </h2>
            <p className="mt-1 text-[0.86rem] text-muted">
              Email your CV and portfolio. We read every application.
            </p>
          </div>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent("Application — 360 Business Consultants")}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3 text-[0.84rem] font-medium text-cream transition-colors hover:bg-gold hover:text-white"
          >
            <Check size={15} aria-hidden="true" />
            {site.email}
          </a>
        </div>
      </section>

      <CTABand
        eyebrow="Not looking for a job?"
        title="We also work with partners and freelancers we trust."
        description="If you are an independent designer, developer or marketer with a strong portfolio, introduce yourself. We collaborate on project work when the fit is right."
      />

      <JsonLd data={breadcrumbSchema(crumbs)} />
      <p className="container-x pb-8 text-[0.72rem] text-muted">
        See our{" "}
        <Link href="/about/" className="underline decoration-gold underline-offset-2">
          about page
        </Link>{" "}
        for more on the team, or{" "}
        <Link href="/contact/" className="underline decoration-gold underline-offset-2">
          contact us
        </Link>{" "}
        with a question.
      </p>
    </>
  );
}
