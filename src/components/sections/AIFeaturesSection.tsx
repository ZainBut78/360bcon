import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aiFeatures } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

export function AIFeaturesSection() {
  return (
    <section className="bg-navy py-20 text-cream lg:py-24">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="AI & advanced features"
              title="Automation that earns its place in the business."
              description="We do not add AI for the sake of a badge. Each agent or automation is tied to a specific job: answering faster, qualifying better, reducing admin or connecting systems that should already talk to each other."
              light
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/services/ai-agents-automation/"
                className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-[0.8rem] text-gold-soft transition-colors hover:border-gold-dark hover:bg-gold-dark hover:text-white"
              >
                Explore AI & automation
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-8 max-w-sm text-[0.82rem] leading-relaxed text-cream/70">
              Every deployment starts with approved information, clear limits and a
              human handoff. Your team stays in control of the conversation.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-2">
              {aiFeatures.map((feature, index) => (
                <li key={feature.title}>
                  <Reveal delay={Math.min(index * 0.03, 0.18)}>
                    <div className="group border-t border-cream/10 py-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.65rem] text-gold-soft">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-serif text-[1.02rem] text-cream">
                          {feature.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 pl-8 text-[0.8rem] leading-relaxed text-cream/70">
                        {feature.text}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
