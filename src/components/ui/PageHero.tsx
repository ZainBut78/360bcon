import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 opacity-[0.16]"
      >
        <svg viewBox="0 0 400 400" fill="none" className="h-full w-full">
          <circle cx="200" cy="200" r="160" stroke="#AD8959" strokeWidth="1" />
          <circle
            cx="200"
            cy="200"
            r="190"
            stroke="#AD8959"
            strokeWidth="1"
            strokeDasharray="2 8"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="160"
            ry="70"
            stroke="#AD8959"
            strokeWidth="1"
            transform="rotate(-28 200 200)"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="160"
            ry="70"
            stroke="#C8AD86"
            strokeWidth="1"
            transform="rotate(28 200 200)"
          />
        </svg>
      </div>
      <div className="container-x relative pb-14 pt-10 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <Breadcrumbs items={crumbs} light />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-10"}>
            <p className="eyebrow text-gold-soft">{eyebrow}</p>
            <h1 className="display-page mt-5 max-w-4xl text-cream">{title}</h1>
            {description ? (
              <div className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-cream/65">
                {description}
              </div>
            ) : null}
            {children ? <div className="mt-8">{children}</div> : null}
          </div>
          {aside ? <div className="lg:col-span-4">{aside}</div> : null}
        </div>
      </div>
      <div className="h-1 w-full bg-gradient-to-r from-gold/80 via-gold/30 to-transparent" />
    </section>
  );
}

export function PageCrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-x py-6">
      <Breadcrumbs items={items} />
      <Link href="/" className="sr-only">
        Home
      </Link>
    </nav>
  );
}
