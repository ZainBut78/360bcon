import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { pricingPackages, pricingNotes } from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function PricingTeaser({ light = false }: { light?: boolean }) {
  return (
    <section className={light ? "bg-cream py-20 lg:py-24" : "bg-cream-deep py-20 lg:py-24"}>
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Pricing"
            title="Clear starting points. Honest scoping."
            description="Every business is different, so the final quote follows a conversation. These are the shapes of engagement, not a menu of hidden extras."
          />
          <Link
            href="/pricing/"
            className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
          >
            Pricing details
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {pricingPackages.map((pkg, index) => {
            const dark = pkg.popular;
            return (
              <Reveal key={pkg.name} delay={index * 0.06} className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-7",
                    dark
                      ? "border-navy bg-navy text-cream shadow-lift"
                      : "border-sand bg-cream",
                  )}
                >
                  {dark ? (
                    <span className="absolute right-5 top-5 rounded-full bg-gold-dark px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white">
                      Most popular
                    </span>
                  ) : null}
                  <h3
                    className={cn(
                      "font-serif text-[1.45rem]",
                      dark ? "text-cream" : "text-navy",
                    )}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-4 font-serif text-[1.9rem] leading-none tracking-[-0.03em]",
                      dark ? "text-gold-soft" : "text-gold-dark",
                    )}
                  >
                    {pkg.price}
                  </p>
                  <p
                    className={cn(
                      "mt-1.5 text-[0.7rem] uppercase tracking-[0.14em]",
                      dark ? "text-cream/65" : "text-muted",
                    )}
                  >
                    {pkg.priceNote}
                  </p>
                  <p
                    className={cn(
                      "mt-4 text-[0.86rem] leading-relaxed",
                      dark ? "text-cream/60" : "text-muted",
                    )}
                  >
                    {pkg.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {pkg.features.slice(0, 6).map((feature) => (
                      <li
                        key={feature}
                        className={cn(
                          "flex items-start gap-2.5 text-[0.84rem]",
                          dark ? "text-cream/75" : "text-ink/80",
                        )}
                      >
                        <Check
                          size={14}
                          strokeWidth={2.2}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-gold"
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-7">
                    <Button
                      href="/contact/"
                      variant={dark ? "light" : "outline"}
                      size="md"
                      className="w-full"
                      arrow
                    >
                      {pkg.cta}
                    </Button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 max-w-3xl text-[0.78rem] leading-relaxed text-muted">
          {pricingNotes[0]} {pricingNotes[1]}
        </p>
      </div>
    </section>
  );
}
