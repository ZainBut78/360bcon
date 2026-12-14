import Link from "next/link";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { mainNav, site, whatsappLink } from "@/config/site";

type DropdownItem = { label: string; href: string };

function DesktopDropdown({
  label,
  href,
  items,
  columns = 2,
  viewAllLabel,
}: {
  label: string;
  href: string;
  items: DropdownItem[];
  columns?: number;
  viewAllLabel: string;
}) {
  return (
    <details className="group relative">
      <summary className="flex cursor-pointer list-none items-center gap-1 py-2 text-[0.82rem] font-medium text-ink/80 transition-colors hover:text-navy [&::-webkit-details-marker]:hidden">
        {label}
        <ChevronDown
          size={14}
          aria-hidden="true"
          className="transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="absolute left-1/2 top-full z-50 w-[min(92vw,600px)] -translate-x-1/2 pt-3">
        <div className="rounded-2xl border border-sand bg-cream p-6 shadow-lift">
          <div
            className="grid gap-x-6 gap-y-1"
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="rounded-lg px-2 py-2 text-[0.86rem] leading-snug text-ink/80 transition-colors hover:bg-white hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 border-t border-sand pt-4">
            <Link
              href={href}
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
            >
              {viewAllLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </details>
  );
}

export function Header() {
  const serviceItems = services.map((service) => ({
    label: service.navTitle,
    href: `/services/${service.slug}/`,
  }));
  const industryItems = industries.map((industry) => ({
    label: industry.title,
    href: `/industries/${industry.slug}/`,
  }));

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold-dark px-5 py-3 text-sm font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-sand/70 bg-cream/95 shadow-[0_8px_30px_-24px_rgba(14,39,72,0.5)] backdrop-blur">
        <div className="container-x flex h-[76px] items-center justify-between gap-6">
          <Logo />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            <Link
              href="/about/"
              prefetch={false}
              className="py-2 text-[0.82rem] font-medium text-ink/80 transition-colors hover:text-navy"
            >
              About
            </Link>
            <DesktopDropdown
              label="Services"
              href="/services/"
              items={serviceItems}
              viewAllLabel="All services"
            />
            <DesktopDropdown
              label="Industries"
              href="/industries/"
              items={industryItems}
              viewAllLabel="All industries"
            />
            <Link
              href="/locations/"
              prefetch={false}
              className="py-2 text-[0.82rem] font-medium text-ink/80 transition-colors hover:text-navy"
            >
              Locations
            </Link>
            <Link
              href="/pricing/"
              prefetch={false}
              className="py-2 text-[0.82rem] font-medium text-ink/80 transition-colors hover:text-navy"
            >
              Pricing
            </Link>
            <Link
              href="/blog/"
              prefetch={false}
              className="py-2 text-[0.82rem] font-medium text-ink/80 transition-colors hover:text-navy"
            >
              Blog
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phone}`}
              className="hidden items-center gap-2 rounded-full border border-sand px-3.5 py-2 text-[0.78rem] font-medium text-navy transition-colors hover:border-gold hover:text-gold-dark xl:inline-flex"
              aria-label={`Call ${site.phoneDisplay}`}
            >
              <Phone size={14} aria-hidden="true" />
              {site.phoneDisplay}
            </a>
            <span className="hidden sm:inline-flex">
              <Button href="/contact/" size="sm" arrow>
                Talk to our team
              </Button>
            </span>

            <details className="group lg:hidden">
              <summary
                className="inline-flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-sand text-navy transition-colors hover:border-gold [&::-webkit-details-marker]:hidden"
                aria-label="Menu"
              >
                <Menu
                  size={20}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="group-open:hidden"
                />
                <X
                  size={20}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className="hidden group-open:block"
                />
              </summary>

              <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-cream/10 bg-navy text-cream">
                <nav aria-label="Mobile" className="container-x pb-16 pt-8">
                  <ul className="divide-y divide-cream/10">
                    {mainNav.map((item, index) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          prefetch={false}
                          className="flex items-baseline justify-between py-4 font-serif text-[1.75rem] leading-none text-cream transition-colors hover:text-gold-soft"
                        >
                          {item.label}
                          <span className="text-[0.62rem] tracking-[0.2em] text-gold-soft">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2">
                    {services.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}/`}
                        prefetch={false}
                        className="py-1 text-[0.8rem] text-cream/70 transition-colors hover:text-cream"
                      >
                        {service.title}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-col gap-4 border-t border-cream/15 pt-8">
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[0.85rem] text-cream/80"
                    >
                      WhatsApp: {site.whatsappDisplay}
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="break-all text-[0.85rem] text-cream/80"
                    >
                      {site.email}
                    </a>
                    <div className="pt-2">
                      <Button href="/contact/" variant="light" size="md" arrow>
                        Talk to our team
                      </Button>
                    </div>
                  </div>
                </nav>
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}
