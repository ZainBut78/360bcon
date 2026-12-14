import { Button } from "@/components/ui/Button";
import { whatsappLink } from "@/config/site";

export function CTABand({
  eyebrow = "Start a conversation",
  title = "Tell us what you want to build. We will tell you how we can help.",
  description = "Share your goals, constraints and timeline. You will get a clear response with practical next steps — not a generic sales deck.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full border border-gold/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 right-[-10%] h-[520px] w-[520px] rounded-full border border-gold/10"
      />
      <div className="container-x relative flex flex-col gap-10 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-soft">{eyebrow}</p>
          <h2 className="mt-5 font-serif text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] tracking-[-0.03em] text-cream">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-cream/60">
            {description}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Button href="/contact/" variant="primary" size="lg" arrow>
            Talk to our team
          </Button>
          <Button
            href={whatsappLink()}
            variant="ghost"
            size="lg"
            className="justify-center"
          >
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
