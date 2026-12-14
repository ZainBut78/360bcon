import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/data/portfolio";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function PortfolioTeaser() {
  if (caseStudies.length === 0) return null;

  return (
    <section className="bg-cream-deep py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Real projects, documented honestly."
            description="We only publish work with permission and outcomes we can verify. No invented clients or made-up numbers."
          />
          <Link
            href="/portfolio/"
            className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
          >
            View portfolio
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {caseStudies.slice(0, 2).map((study) => (
            <Reveal key={study.slug}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
