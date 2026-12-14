import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function ServicesSection() {
  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                One team for the work that
                <br className="hidden sm:block" /> moves the business forward.
              </>
            }
            description="Eight connected disciplines. We bring in the parts your project needs and keep them pointed at the same commercial goal."
          />
          <Link
            href="/services/"
            className="link-underline shrink-0 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-navy"
          >
            All services
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={Math.min(index * 0.04, 0.24)}>
              <ServiceCard service={service} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
