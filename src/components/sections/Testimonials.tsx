import { Star } from "lucide-react";

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company?: string;
  rating?: number;
};

/**
 * Testimonials component — deliberately NOT rendered anywhere yet.
 *
 * Do not add this to a page until you have real, permissioned reviews from
 * actual clients. Inventing testimonials or ratings is misleading and can
 * breach advertising rules. When you have genuine quotes, pass them in and
 * render this component on the About or Portfolio page.
 */
export function Testimonials({
  testimonials,
  title = "What clients say",
}: {
  testimonials: Testimonial[];
  title?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-cream py-20 lg:py-24">
      <div className="container-x">
        <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight tracking-[-0.03em] text-navy">
          {title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure
              key={`${testimonial.name}-${testimonial.quote.slice(0, 24)}`}
              className="flex h-full flex-col rounded-2xl border border-sand bg-white/60 p-6"
            >
              {typeof testimonial.rating === "number" ? (
                <div
                  className="flex gap-1 text-gold"
                  aria-label={`${testimonial.rating} out of 5`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={14}
                      aria-hidden="true"
                      fill={index < testimonial.rating! ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              ) : null}
              <blockquote className="mt-4 flex-1 font-serif text-[1.15rem] leading-relaxed text-navy">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-sand pt-4 text-[0.8rem] text-muted">
                <span className="font-semibold text-ink">{testimonial.name}</span>
                {testimonial.role ? `, ${testimonial.role}` : ""}
                {testimonial.company ? ` · ${testimonial.company}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
