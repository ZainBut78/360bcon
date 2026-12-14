import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-cream lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full border border-gold/15"
      />
      <div className="container-x relative">
        <p className="eyebrow text-gold-soft">404 — Page not found</p>
        <h1 className="display-page mt-5 max-w-3xl text-cream">
          This page has moved, or never existed.
        </h1>
        <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-cream/65">
          The link may be broken or the page may have been renamed. Use the options
          below to find what you need, or tell us what you were looking for.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="primary" size="lg">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Button>
          <Button href="/contact/" variant="ghost" size="lg" arrow>
            Tell us what you need
          </Button>
        </div>

        <div className="mt-14 max-w-3xl border-t border-cream/15 pt-8">
          <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            <Search size={14} aria-hidden="true" />
            Popular destinations
          </p>
          <div className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {[
              { label: "All services", href: "/services/" },
              { label: "Pricing", href: "/pricing/" },
              { label: "Industries", href: "/industries/" },
              { label: "Locations", href: "/locations/" },
              { label: "About us", href: "/about/" },
              { label: "Blog", href: "/blog/" },
              { label: "FAQ", href: "/faq/" },
              { label: "Contact", href: "/contact/" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b border-cream/10 py-2 text-[0.9rem] text-cream/70 transition-colors hover:text-gold-soft"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="rounded-full border border-cream/20 px-3 py-1.5 text-[0.74rem] text-cream/60 transition-colors hover:border-gold hover:text-gold-soft"
              >
                {service.navTitle}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
