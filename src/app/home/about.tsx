export function About() {
    return (
        <section
        id="about"
        className="relative overflow-hidden py-30"
        >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,48,212,.10),transparent_35%),radial-gradient(circle_at_right,rgba(0,218,243,.10),transparent_40%)]" />

        <div className="container-layout relative z-10">
            <div className="grid gap-10 lg:grid-cols-12">
            {/* LEFT */}
            <div className="lg:col-span-7">
                <p className="text-caption mb-4 text-secondary">
                ABOUT ME
                </p>

                <h2 className="heading-section mb-8 max-w-2xl">
                Engineering with{" "}
                <span className="text-primary">
                    Empathy.
                </span>
                </h2>

                <p className="text-body-lg max-w-2xl text-text-muted">
                I’m an Informatics Engineering student at Universitas Brawijaya who enjoys turning ideas into functional digital experiences. I explore web and mobile development, creative problem-solving, and user-focused design, while continuously learning through projects and collaboration.
                </p>

                {/* EDUCATION CARD */}
                <div className="glass mt-12 rounded-4xl border border-white/5 p-8">
                    <div className="mb-7 flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-secondary/20 bg-secondary/10">
                        <span className="text-lg text-secondary">
                            ✦
                        </span>
                        </div>

                        <div>
                        <p className="text-caption text-secondary">
                            EDUCATION
                        </p>

                        <h3 className="text-[1.4rem] font-bold text-white">
                            Academic Journey
                        </h3>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="border-l border-primary/20 pl-5">
                            <p className="mb-2 text-sm font-semibold tracking-[0.14em] text-primary">
                                2021 - 2024
                            </p>

                            <h4 className="mb-2 text-xl font-bold text-white">
                                Science Major
                            </h4>

                            <p className="text-body text-text-muted">
                                SMA Negeri 1 Sampang, Indonesia • High School Student
                            </p>
                        </div>
                        <div className="border-l border-primary/20 pl-5">
                            <p className="mb-2 text-sm font-semibold tracking-[0.14em] text-primary">
                                2024 - Present
                            </p>

                            <h4 className="mb-2 text-xl font-bold text-white">
                                Informatics Engineering
                            </h4>

                            <p className="text-body text-text-muted">
                                Brawijaya University, Indonesia • Undergraduate Student
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col gap-6 lg:col-span-5">
                {/* QUOTE */}
                <div className="glass relative overflow-hidden rounded-4xl border border-primary/10 p-8">
                <div className="absolute left-0 top-0 h-full w-1 bg-linear-to-b from-primary to-transparent" />

                <p className="mb-6 text-[1.1rem] italic leading-relaxed text-white">
                    “Precision is the difference between a
                    functional interface and a memorable
                    experience.”
                </p>

                <span className="text-caption text-primary">
                    — DESIGN PHILOSOPHY
                </span>
                </div>

                {/* CURRENT FOCUS */}
                <div className="glass rounded-4xl border border-secondary/10 p-8">
                <div className="mb-7">
                    <p className="text-caption text-secondary">
                    CURRENT FOCUS
                    </p>

                    <h3 className="mt-2 text-[1.4rem] font-bold text-white">
                    What I'm Working On
                    </h3>
                </div>

                <div className="space-y-6">
                    <div className="border-l border-primary/20 pl-5">
                    <h4 className="mb-2 font-semibold text-white">
                        Web & Mobile Development
                    </h4>

                    <p className="text-body text-text-muted">
                        Building responsive web interfaces and exploring mobile application development through hands-on projects.
                    </p>
                    </div>

                    <div className="border-l border-secondary/20 pl-5">
                    <h4 className="mb-2 font-semibold text-white">
                        AI-Powered Applications
                    </h4>

                    <p className="text-body text-text-muted">
                        Integrating AI capabilities into applications, including independent model development and API-based workflows.
                    </p>
                    </div>

                    <div className="border-l border-white/10 pl-5">
                    <h4 className="mb-2 font-semibold text-white">
                        User-Centered Design
                    </h4>

                    <p className="text-body text-text-muted">
                        Collaborating with teams to turn ideas into usable products through thoughtful interface implementation and iterative problem-solving.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}