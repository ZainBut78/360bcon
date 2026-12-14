import type { ReactNode } from "react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Statement() {
  return (
    <section className="bg-cream py-20 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="eyebrow text-gold-dark">The starting point</p>
              <h2 className="display-statement mt-6 text-navy">
                Today, your customers meet your business{" "}
                <span className="italic text-gold-dark">online</span> before they
                ever meet you.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:pt-16">
            <Reveal delay={0.1}>
              <p className="text-[0.98rem] leading-relaxed text-muted">
                They check your website, read a review, compare a competitor and
                decide whether you look credible — usually on a phone and usually
                in minutes. Every touchpoint either earns trust or quietly loses
                it.
              </p>
              <Link
                href="/about/"
                className="link-underline mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
              >
                How we think
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatementBand({
  eyebrow,
  children,
  linkLabel,
  linkHref,
}: {
  eyebrow: string;
  children: ReactNode;
  linkLabel?: string;
  linkHref?: string;
}) {
  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={children} />
        {linkLabel && linkHref ? (
          <Link
            href={linkHref}
            className="link-underline mt-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:text-navy"
          >
            {linkLabel}
          </Link>
        ) : null}
      </div>
    </section>
  );
}
