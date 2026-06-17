import { SkillData } from "@/src/data/skills";

export function Skills() {
  const firstRow = SkillData.slice(
    0,
    Math.ceil(SkillData.length / 2)
  );

  const secondRow = SkillData.slice(
    Math.ceil(SkillData.length / 2)
  );

  return (
    <section className="relative overflow-hidden py-30">
      <div className="absolute inset-0" />

      <div className="container-layout relative z-10">
        <div className="mb-20 text-center">
          <p className="text-caption mb-4 text-secondary">
            STACK & TOOLS
          </p>

          <h2 className="heading-section mb-5">
            Tech <span className="text-primary">DNA</span>
          </h2>

          <p className="mx-auto max-w-2xl text-body text-text-muted">
            Technologies and tools I use to design, build,
            and deploy modern digital products.
          </p>
        </div>

        <div className="relative">
          {/* Fade kiri */}
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-linear-to-r from-background to-transparent" />

          {/* Fade kanan */}
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-linear-to-l from-background to-transparent" />

          {/* ROW 1 */}
          <div className="overflow-hidden">
            <div className="animate-marquee flex w-max gap-6">
              {[...firstRow, ...firstRow].map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className={`glass flex min-w-[320px] items-center gap-5 rounded-[28px] border border-white/5 p-6 transition-all duration-300 ${item.glow}`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/3 text-lg font-bold text-primary">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ROW 2 */}
          <div className="mt-6 overflow-hidden">
            <div className="animate-marquee-reverse flex w-max gap-6">
              {[...secondRow, ...secondRow].map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  className={`glass flex min-w-[320px] items-center gap-5 rounded-[28px] border border-white/5 p-6 transition-all duration-300 ${item.glow}`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/3 text-lg font-bold text-primary">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-text-muted">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}