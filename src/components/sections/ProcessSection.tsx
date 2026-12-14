import { processSteps } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function ProcessSection({
  compact = false,
  light = false,
}: {
  compact?: boolean;
  light?: boolean;
}) {
  return (
    <section
      className={
        light
          ? "bg-cream-deep py-16 lg:py-20"
          : "bg-cream py-20 lg:py-24"
      }
    >
      <div className="container-x">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="How we work"
            title="A clear process, from first conversation to long-term growth."
            description={
              compact
                ? undefined
                : "No mystery, no disappearing acts. Each stage has a defined output, a review point and a decision about what happens next."
            }
          />
          {!compact ? (
            <Button href="/contact/" variant="outline" size="sm" arrow>
              Start a project
            </Button>
          ) : null}
        </div>

        <ol className="mt-12 grid gap-0 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <li key={step.number} className="relative">
              <Reveal delay={index * 0.06}>
                <div className="border-l border-sand pb-8 pl-6 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pt-6">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[4px] top-0 h-[7px] w-[7px] rounded-full bg-gold lg:-top-[4px] lg:left-0"
                  />
                  <span className="font-serif text-sm text-gold-dark">{step.number}</span>
                  <h3 className="mt-3 font-serif text-[1.35rem] text-navy">{step.title}</h3>
                  <p className="mt-2 max-w-[15rem] text-[0.86rem] leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
