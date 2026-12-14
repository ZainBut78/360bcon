import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { differenceCards } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function DifferenceSection() {
  return (
    <section className="bg-navy py-20 text-cream lg:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="The 360 difference"
          title="Not another vendor. A partner with a complete view."
          description="Most digital problems are connected: a weak website limits ads, poor tracking hides what works, and disconnected systems slow the team down. We look at the whole picture."
          light
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4">
          {differenceCards.map((card, index) => (
            <Reveal key={card.number} delay={index * 0.05} className="h-full">
              <article className="group flex h-full flex-col bg-navy p-6 transition-colors duration-300 hover:bg-navy-700 sm:p-7">
                <span className="font-serif text-sm text-gold-soft">{card.number}</span>
                <h3 className="mt-10 font-serif text-[1.25rem] leading-snug text-cream">
                  {card.title}
                </h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-cream/55">
                  {card.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/about/"
            className="link-underline text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-soft transition-colors hover:text-cream"
          >
            More about us
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
