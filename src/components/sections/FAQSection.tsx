import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Faq } from "@/data/services";
import { homeFaqs } from "@/data/faqs";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/motion/Reveal";

export function FAQSection({
  faqs = homeFaqs,
  eyebrow = "Questions",
  title = "Straight answers, before you commit.",
  description = "If your question is not here, ask us directly. We would rather have an honest conversation than send a generic proposal.",
  accent = false,
}: {
  faqs?: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
  accent?: boolean;
}) {
  return (
    <section
      className={
        accent ? "bg-cream-deep py-20 lg:py-24" : "bg-cream py-20 lg:py-24"
      }
    >
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow text-gold-dark">{eyebrow}</p>
              <h2 className="mt-5 font-serif text-[clamp(2rem,3.2vw,2.8rem)] leading-[1.1] tracking-[-0.03em] text-navy">
                {title}
              </h2>
              <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted">
                {description}
              </p>
              <Link
                href="/faq/"
                className="link-underline mt-6 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
              >
                All FAQs
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={0.05}>
            <FAQAccordion faqs={faqs} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
