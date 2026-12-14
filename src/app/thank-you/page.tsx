import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { ConversionTracker } from "@/components/layout/ConversionTracker";
import { Button } from "@/components/ui/Button";
import { site, whatsappLink } from "@/config/site";
import { services } from "@/data/services";

export const metadata: Metadata = buildMetadata({
  title: "Thank You — Message Received",
  description:
    "Thank you for contacting 360 Business Consultants. Your message has been received and we will reply within one business day.",
  path: "/thank-you/",
  image: "/og/contact.png",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <>
      <ConversionTracker />
      <section className="relative overflow-hidden bg-navy py-20 text-cream lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-gold/15"
        />
        <div className="container-x relative">
          <div className="max-w-2xl">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 text-gold-soft">
              <CheckCircle2 size={26} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-8 text-gold-soft">Message received</p>
            <h1 className="display-page mt-5 text-cream">
              Thank you. We will be in touch shortly.
            </h1>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-cream/65">
              Your enquiry has reached our team. We typically reply within one
              business day. If your project is urgent, message us on WhatsApp and we
              will prioritise it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                href={whatsappLink(
                  "Hello 360 Business Consultants, I just submitted an enquiry through your website.",
                )}
                variant="primary"
                size="lg"
                arrow
              >
                Continue on WhatsApp
              </Button>
              <Button href="/" variant="ghost" size="lg">
                Back to home
              </Button>
            </div>
            <p className="mt-6 text-[0.84rem] text-cream/70">
              Prefer email? Write to{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-cream/70 underline decoration-gold/60 underline-offset-2"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-20">
        <div className="container-x">
          <h2 className="font-serif text-[clamp(1.6rem,2.8vw,2.2rem)] tracking-[-0.03em] text-navy">
            While you wait, explore what we do
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}/`}
                className="group flex items-center justify-between gap-3 border-t border-sand py-3 text-[0.9rem] text-navy transition-colors hover:text-gold-dark"
              >
                {service.navTitle}
                <span
                  aria-hidden="true"
                  className="text-gold-dark transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-[0.84rem] text-muted">
            You can also read our{" "}
            <Link
              href="/blog/"
              className="underline decoration-gold underline-offset-2 hover:text-gold-dark"
            >
              insights
            </Link>{" "}
            or see{" "}
            <Link
              href="/pricing/"
              className="underline decoration-gold underline-offset-2 hover:text-gold-dark"
            >
              pricing
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
