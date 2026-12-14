import { Plus } from "lucide-react";
import type { Faq } from "@/data/services";
import { cn } from "@/lib/utils";

export function FAQAccordion({
  faqs,
  light = false,
  className,
}: {
  faqs: Faq[];
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("divide-y", light ? "divide-cream/15" : "divide-sand", className)}>
      {faqs.map((faq) => (
        <details
          key={faq.q}
          className={cn(
            "group py-5 first:pt-0 last:pb-0",
            light ? "text-cream" : "text-ink",
          )}
        >
          <summary
            className={cn(
              "flex cursor-pointer list-none items-start justify-between gap-6 text-left font-serif text-[1.15rem] leading-snug tracking-[-0.01em] transition-colors marker:content-none [&::-webkit-details-marker]:hidden",
              light ? "hover:text-gold-soft" : "hover:text-gold-dark",
            )}
          >
            <span className="pr-2 font-serif text-[1.08rem] font-medium sm:text-[1.15rem]">
              {faq.q}
            </span>
            <Plus
              size={20}
              strokeWidth={1.6}
              aria-hidden="true"
              className={cn(
                "mt-1 shrink-0 transition-transform duration-300 group-open:rotate-45",
                light ? "text-gold-soft" : "text-gold-dark",
              )}
            />
          </summary>
          <p
            className={cn(
              "mt-3 max-w-3xl text-[0.95rem] leading-relaxed",
              light ? "text-cream/70" : "text-muted",
            )}
          >
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}
