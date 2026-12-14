import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Industry } from "@/data/industries";
import { industryIcons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function IndustryCard({
  industry,
  light = false,
}: {
  industry: Industry;
  light?: boolean;
}) {
  const Icon = industryIcons[industry.icon];

  return (
    <Link
      href={`/industries/${industry.slug}/`}
      className={cn(
        "card-lift group flex h-full flex-col rounded-2xl border p-5 sm:p-6",
        light
          ? "border-cream/15 bg-cream/[0.04] hover:border-gold/60"
          : "border-sand bg-white/55 hover:border-gold/70",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <Icon
          size={22}
          strokeWidth={1.4}
          aria-hidden="true"
          className={light ? "text-gold-soft" : "text-gold-dark"}
        />
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className={cn(
            "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
            light ? "text-cream/70" : "text-sand group-hover:text-gold-dark",
          )}
        />
      </div>
      <h3
        className={cn(
          "mt-8 font-serif text-[1.12rem] leading-snug tracking-[-0.01em]",
          light ? "text-cream" : "text-navy",
        )}
      >
        {industry.title}
      </h3>
      <p
        className={cn(
          "mt-2 line-clamp-3 text-[0.84rem] leading-relaxed",
          light ? "text-cream/60" : "text-muted",
        )}
      >
        {industry.summary.split(". ")[0]}.
      </p>
    </Link>
  );
}
