export function ProjectsHero() {
  return (
    <section className="relative overflow-hidden pt-40 pb-24">
      <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-primary/10 blur-[120px]" />

      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[120px]" />

      <div className="container-layout">
        <p className="text-caption mb-6 text-primary">
          SELECTED WORKS
        </p>

        <h1 className="heading-display max-w-4xl">
          Engineering
          <br />
          <span className="text-secondary-soft">
            Digital
          </span>
          <br />
          Experiences.
        </h1>

        <p className="text-body-lg mt-8 max-w-2xl text-text-muted">
          A collection of frontend experiments,
          full-stack applications, and high-fidelity
          interfaces crafted with technical precision
          and creative flair.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          {[
            "All",
            "React",
            "TypeScript",
            "UI/UX",
            "Machine Learning",
          ].map((item, index) => (
            <button
              key={item}
              className={`rounded-full px-5 py-2 text-xs uppercase tracking-[0.15em]
              ${
                index === 0
                  ? "border border-primary/40 bg-primary/10 text-primary"
                  : "glass text-text-muted"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}