import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { serviceIcons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  index,
  light = false,
}: {
  service: Service;
  index: number;
  light?: boolean;
}) {
  const Icon = serviceIcons[service.icon];
  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/services/${service.slug}/`}
      className={cn(
        "card-lift group flex h-full flex-col rounded-2xl border p-6 sm:p-7",
        light
          ? "border-cream/15 bg-cream/[0.04] hover:border-gold/60"
          : "border-sand bg-white/55 hover:border-gold/70",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "font-serif text-sm tracking-wide",
            light ? "text-gold-soft" : "text-gold-dark",
          )}
        >
          {number}
        </span>
        <Icon
          size={24}
          strokeWidth={1.4}
          aria-hidden="true"
          className={light ? "text-gold-soft" : "text-gold-dark"}
        />
      </div>
      <h3
        className={cn(
          "mt-9 font-serif text-[1.3rem] leading-tight tracking-[-0.02em]",
          light ? "text-cream" : "text-navy",
        )}
      >
        {service.title}
      </h3>
      <p
        className={cn(
          "mt-3 line-clamp-3 text-[0.9rem] leading-relaxed",
          light ? "text-cream/60" : "text-muted",
        )}
      >
        {service.summary.split(". ")[0]}.
      </p>
      <span
        className={cn(
          "mt-auto flex items-center gap-1.5 pt-7 text-[0.72rem] font-semibold uppercase tracking-[0.16em]",
          light ? "text-gold-soft" : "text-gold-dark",
        )}
      >
        Explore service
        <ArrowUpRight
          size={14}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}
