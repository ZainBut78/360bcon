import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { industries } from "@/data/industries";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function IndustriesSection() {
  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Industries"
            title="Built around the way your industry actually sells."
            description="A clinic, a restaurant and an exporter do not share a customer journey. We start from the specifics of your market."
          />
          <Link
            href="/industries/"
            className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
          >
            All industries
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mt-10">
        <div className="container-x">
          <div className="flex items-center justify-between pb-4 text-[0.68rem] uppercase tracking-[0.16em] text-muted lg:hidden">
            <span>Scroll to explore</span>
            <ArrowRight size={14} aria-hidden="true" />
          </div>
        </div>
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2.5rem,calc((100vw-1240px)/2+2.5rem))]"
          role="list"
          aria-label="Industries we serve"
        >
          {industries.map((industry, index) => (
            <div
              key={industry.slug}
              role="listitem"
              className="w-[262px] shrink-0 snap-start sm:w-[290px]"
            >
              <Reveal delay={Math.min(index * 0.03, 0.2)} className="h-full">
                <IndustryCard industry={industry} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
