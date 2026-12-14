import { techStack } from "@/data/content";

export function TechMarquee() {
  return (
    <section className="border-y border-sand bg-cream-deep py-10">
      <div className="container-x mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="eyebrow text-gold-dark">Technology we build with</p>
        <p className="text-[0.75rem] text-muted">
          Chosen for fit, speed and long-term maintainability.
        </p>
      </div>
      <div className="marquee" aria-label="Technology stack">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-3 pr-3"
            >
              {techStack.map((item) => (
                <li
                  key={`${copy}-${item}`}
                  className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-sand bg-cream px-4 py-2 text-[0.8rem] text-navy"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
