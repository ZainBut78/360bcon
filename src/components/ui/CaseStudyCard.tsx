import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={study.image}
          alt={`${study.title} — ${study.client}`}
          width={1200}
          height={750}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-gold-soft">
          {study.industry}
        </span>
      </div>
      <div className="p-6">
        <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">
          {study.client}
        </p>
        <h3 className="mt-2 font-serif text-[1.35rem] leading-snug text-navy">
          {study.title}
        </h3>
        <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{study.summary}</p>
        <span className="mt-4 flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-dark">
          View case study
          <ArrowUpRight size={14} aria-hidden="true" />
        </span>
      </div>
    </>
  );

  const className =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-white/55 card-lift";

  if (study.href) {
    return (
      <Link href={study.href} className={className}>
        {content}
      </Link>
    );
  }

  return <article className={className}>{content}</article>;
}
