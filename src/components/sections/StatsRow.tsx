const stats = [
  {
    value: 360,
    suffix: "°",
    label: "Complete solutions",
    text: "Strategy, design, build and growth under one roof.",
  },
  {
    value: 3,
    suffix: "",
    label: "Regions served",
    text: "Pakistan, the United Kingdom and the UAE.",
  },
  {
    display: "24/7",
    label: "AI-powered response",
    text: "Agents that answer customers outside office hours.",
  },
  {
    value: 1,
    suffix: "",
    label: "Dedicated team",
    text: "One accountable team for every project.",
  },
];

export function StatsRow() {
  return (
    <section className="border-y border-gold/20 bg-navy text-cream">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-10 py-12 lg:grid-cols-4 lg:py-14">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-[clamp(2.6rem,4.6vw,4rem)] leading-none tracking-[-0.04em] text-gold-soft">
              {"display" in stat ? (
                stat.display
              ) : (
                <>
                  {stat.value}
                  {stat.suffix}
                </>
              )}
            </p>
            <p className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cream">
              {stat.label}
            </p>
            <p className="mt-2 max-w-[15rem] text-[0.8rem] leading-relaxed text-cream/70">
              {stat.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
