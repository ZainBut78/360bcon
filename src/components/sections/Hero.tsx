import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";

const lines = [
  "Websites, AI &",
  "Digital Growth",
  "for Businesses",
  "That Want to Lead",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-cream">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(to_right,rgba(173,137,89,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(173,137,89,0.06)_1px,transparent_1px)] [background-size:120px_120px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-[8%] hidden w-[500px] opacity-60 lg:block xl:right-[2%] xl:w-[560px]"
      >
        <svg viewBox="0 0 560 560" fill="none" className="h-auto w-full">
          <circle cx="280" cy="280" r="210" stroke="#AD8959" strokeWidth="1" opacity="0.7" />
          <circle
            cx="280"
            cy="280"
            r="255"
            stroke="#AD8959"
            strokeWidth="1"
            strokeDasharray="2 10"
            opacity="0.5"
          />
          <g className="orbit-slow">
            <ellipse
              cx="280"
              cy="280"
              rx="210"
              ry="82"
              stroke="#AD8959"
              strokeWidth="1.2"
              opacity="0.85"
            />
            <circle cx="490" cy="280" r="4" fill="#AD8959" />
          </g>
          <g className="orbit-slow-reverse">
            <ellipse
              cx="280"
              cy="280"
              rx="210"
              ry="82"
              stroke="#C8AD86"
              strokeWidth="1.2"
              opacity="0.55"
              transform="rotate(48 280 280)"
            />
            <circle cx="419" cy="403" r="3" fill="#C8AD86" />
          </g>
          <text
            x="280"
            y="300"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="104"
            fill="#FAF7F0"
            opacity="0.14"
          >
            360°
          </text>
          <text
            x="280"
            y="338"
            textAnchor="middle"
            fontFamily="Inter, Arial, sans-serif"
            fontSize="10"
            letterSpacing="6"
            fill="#AD8959"
            opacity="0.8"
          >
            ONE VISION
          </text>
        </svg>
      </div>

      <div className="container-x relative pb-16 pt-14 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-cream/70">
          <span className="text-gold-soft">360 Business Consultants</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
          <span>Islamabad</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold/70" />
          <span>Pakistan · UK · UAE</span>
        </div>

        <h1
          className="display-hero mt-8 max-w-[15ch] text-cream"
          aria-label="Websites, AI and Digital Growth for Businesses That Want to Lead"
        >
          <span aria-hidden="true">
            {lines.map((line, index) => (
              <span className="hero-line" key={line}>
                <span style={{ animationDelay: `${0.08 + index * 0.09}s` }}>{line}</span>
              </span>
            ))}
          </span>
        </h1>

        <p className="mt-7 flex items-center gap-3 text-[0.76rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
          <span aria-hidden="true" className="h-px w-8 bg-gold/70" />
          {site.tagline}
        </p>

        <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-cream/65">
          We build websites, AI agents, software and marketing systems for
          businesses that want a complete, coordinated digital operation — not a
          pile of disconnected tools.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/contact/" variant="primary" size="lg" arrow>
            Talk to our team
          </Button>
          <Button href="/services/" variant="ghost" size="lg">
            Explore services
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-cream/10 pt-6 text-[0.7rem] uppercase tracking-[0.14em] text-cream/65">
          <span>Websites</span>
          <span>AI & automation</span>
          <span>Software</span>
          <span>SEO</span>
          <span>Google Ads</span>
          <span>Branding</span>
        </div>
      </div>
    </section>
  );
}
