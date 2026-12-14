import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { site, whatsappLink, isPlaceholder } from "@/config/site";

const companyLinks = [
  { label: "About us", href: "/about/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Careers", href: "/careers/" },
  { label: "FAQ", href: "/faq/" },
  { label: "Locations", href: "/locations/" },
  { label: "Contact", href: "/contact/" },
  { label: "Blog", href: "/blog/" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy-policy/" },
  { label: "Terms", href: "/terms/" },
  { label: "Cookie policy", href: "/cookie-policy/" },
];

export function Footer() {
  return (
    <footer className="bg-navy text-cream">
      <div className="container-x pb-10 pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-3">
            <Logo light />
            <p className="mt-6 max-w-xs font-serif text-[1.15rem] leading-snug text-cream/85">
              {site.tagline}
            </p>
            <p className="mt-4 max-w-xs text-[0.84rem] leading-relaxed text-cream/55">
              Creative technology and business consultancy for organisations in
              Pakistan, the UK and the UAE.
            </p>
            <div className="mt-7 space-y-3 text-[0.84rem]">
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-2.5 break-all text-cream/70 transition-colors hover:text-gold-soft"
              >
                <Mail size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                {site.email}
              </a>
              <a
                href={`tel:${site.phone}`}
                className="flex items-center gap-2.5 text-cream/70 transition-colors hover:text-gold-soft"
              >
                <Phone size={15} className="shrink-0" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-cream/70 transition-colors hover:text-gold-soft"
              >
                <MessageCircle size={15} className="shrink-0" aria-hidden="true" />
                WhatsApp us
              </a>
              <p className="flex items-center gap-2.5 text-cream/70">
                <MapPin size={15} className="shrink-0" aria-hidden="true" />
                {site.address.city}, {site.address.countryName}
              </p>
            </div>
            {!isPlaceholder(site.social.linkedin) ? (
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-gold hover:text-gold-soft"
                aria-label="360 Business Consultants on LinkedIn"
              >
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
                </svg>
              </a>
            ) : null}
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Services
            </h2>
            <ul className="mt-5 space-y-2.5">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}/`}
                    className="inline-flex text-[0.83rem] leading-snug text-cream/65 transition-colors hover:text-cream"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Industries" className="lg:col-span-3">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
              Industries
            </h2>
            <ul className="mt-5 space-y-2.5">
              {industries.map((industry) => (
                <li key={industry.slug}>
                  <Link
                    href={`/industries/${industry.slug}/`}
                    className="inline-flex text-[0.83rem] leading-snug text-cream/65 transition-colors hover:text-cream"
                  >
                    {industry.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid grid-cols-2 gap-8 lg:col-span-3 lg:grid-cols-1">
            <nav aria-label="Company">
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                Company
              </h2>
              <ul className="mt-5 space-y-2.5">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex text-[0.83rem] text-cream/65 transition-colors hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                Start a project
              </h2>
              <p className="mt-5 text-[0.83rem] leading-relaxed text-cream/55">
                Tell us what you are trying to build or improve. We will reply with
                honest next steps.
              </p>
              <Link
                href="/contact/"
                className="mt-4 inline-flex items-center gap-1.5 border-b border-gold/50 pb-1 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-gold-soft transition-colors hover:border-gold hover:text-cream"
              >
                Talk to our team
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-cream/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.76rem] text-cream/70">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[0.76rem] text-cream/70 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[0.7rem] text-cream/65">
          Serving Pakistan · United Kingdom · UAE · South Asia
        </p>
      </div>
    </footer>
  );
}
