export function Certificate() {
    return(
        <section className="relative overflow-hidden py-27.5">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,218,243,.08),transparent_50%)]" />

            <div className="container-layout relative z-10">
            <div className="mb-14 text-center">
                <p className="text-caption text-secondary mb-4">
                CERTIFICATIONS
                </p>

                <h2 className="heading-section">
                Key <span className="text-primary">Certifications</span>
                </h2>
            </div>

            <div className="flex flex-wrap justify-center gap-5">
                {[
                "Google UX Professional",
                "Advanced React Patterns",
                "AWS Cloud Practitioner",
                ].map((cert) => (
                <div
                    key={cert}
                    className="glass flex items-center gap-4 rounded-full border border-white/5 bg-white/2 px-7 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20"
                >
                    <div className="h-3 w-3 rounded-full bg-primary shadow-[0_0_20px_rgba(255,173,225,.7)]" />

                    <p className="text-sm font-medium text-white">
                    {cert}
                    </p>
                </div>
                ))}
            </div>
            </div>
        </section>
    )
}