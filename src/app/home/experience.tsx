import { ExperienceData } from "@/src/data/experience";

export function Experience() {
    return(
        <section className="relative py-30">
            <div className="container-layout">
            <div className="mb-16 text-center">
                <p className="text-caption text-primary mb-4">
                EXPERIENCE
                </p>

                <h2 className="heading-section">
                Organization <span className="text-secondary">Path</span>
                </h2>
            </div>

            <div className="space-y-6">
                {ExperienceData.map((job) => (
                <div
                    key={job.title}
                    className="glass flex flex-col items-start justify-between gap-8 rounded-4xl border border-white/5 px-8 py-8 transition-all duration-300 hover:border-white/10 hover:bg-white/3 md:flex-row md:items-center"
                >
                    <div className="flex items-center gap-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/3 text-md font-bold text-white">
                        {job.icon}
                    </div>

                    <div>
                        <h3 className="mb-1 text-xl font-bold text-white">
                        {job.title}
                        </h3>

                        <p className="text-body text-text-muted">
                        {job.company}
                        </p>
                    </div>
                    </div>

                    <div
                    className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] ${job.color}`}
                    >
                    {job.type}
                    </div>
                </div>
                ))}
            </div>
            </div>
        </section>
    )
}