import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { site, whatsappLink } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";

export function ContactSection({ id = "contact" }: { id?: string }) {
  return (
    <section id={id} className="relative overflow-hidden bg-navy py-20 text-cream lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 h-[420px] w-[420px] rounded-full border border-gold/15"
      />
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow text-gold-soft">Talk to our team</p>
            <h2 className="mt-5 font-serif text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.08] tracking-[-0.03em] text-cream">
              Tell us what you are trying to build.
            </h2>
            <p className="mt-5 max-w-md text-[0.97rem] leading-relaxed text-cream/60">
              Share the goal, the problem and any deadline you are working with.
              We will reply with a clear view of what we can do and what it takes.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${site.email}`}
                className="flex items-start gap-3 text-[0.9rem] text-cream/75 transition-colors hover:text-gold-soft"
              >
                <Mail size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span className="break-all">{site.email}</span>
              </a>
              <a
                href={`tel:${site.phone}`}
                className="flex items-center gap-3 text-[0.9rem] text-cream/75 transition-colors hover:text-gold-soft"
              >
                <Phone size={17} className="shrink-0" aria-hidden="true" />
                {site.phoneDisplay}
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[0.9rem] text-cream/75 transition-colors hover:text-gold-soft"
              >
                <MessageCircle size={17} className="shrink-0" aria-hidden="true" />
                WhatsApp: {site.whatsappDisplay}
              </a>
              <p className="flex items-center gap-3 text-[0.9rem] text-cream/75">
                <MapPin size={17} className="shrink-0" aria-hidden="true" />
                {site.address.city}, {site.address.countryName}
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-cream/15">
              <div className="relative aspect-[16/7] bg-navy-700">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(173,137,89,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(173,137,89,0.25)_1px,transparent_1px)] [background-size:36px_36px]"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <MapPin size={22} className="text-gold-soft" aria-hidden="true" />
                  <p className="mt-2 text-[0.8rem] text-cream/70">
                    {site.address.city}, {site.address.countryName}
                  </p>
                  <p className="mt-1 text-[0.66rem] uppercase tracking-[0.14em] text-cream/65">
                    Full address & map coming soon
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-[0.76rem] leading-relaxed text-cream/65">
              Prefer email?{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-cream/70 underline decoration-gold/60 underline-offset-2"
              >
                Send us the details
              </a>{" "}
              and we will take it from there.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-sand bg-cream p-5 text-ink shadow-lift sm:p-8">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-serif text-[1.4rem] text-navy">Project enquiry</h3>
                <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted">
                  Fields marked * are required
                </p>
              </div>
              <ContactForm />
            </div>
            <p className="mt-4 text-[0.74rem] leading-relaxed text-cream/65">
              If the form is unavailable, message us on{" "}
              <Link
                href="/contact/"
                className="text-cream/70 underline decoration-gold/60 underline-offset-2"
              >
                the contact page
              </Link>{" "}
              or WhatsApp.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
