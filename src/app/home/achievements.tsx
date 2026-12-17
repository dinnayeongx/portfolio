import { Award, Trophy } from "lucide-react";
import { AchievementData } from "@/src/data/achievements";

export function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-28 overflow-hidden py-16 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_35%,rgba(255,122,217,.09),transparent_35%),radial-gradient(circle_at_85%_70%,rgba(125,231,255,.08),transparent_35%)]" />
      <div className="container-layout relative z-10">
        <div className="mb-12 text-center sm:mb-14">
          <p className="text-caption mb-4 text-primary">MILESTONES & RECOGNITION</p>
          <h2 className="heading-section">A Few <span className="text-secondary">Achievements</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
            Small and big milestones from competitions, academic activities, and creative pursuits.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AchievementData.map((item, index) => (
            <article key={`${item.event}-${item.year}`} className="glass group relative min-w-0 overflow-hidden rounded-3xl border border-white/5 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/25 sm:p-6">
              <div className="mb-7 flex items-center justify-between gap-3">
                <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-secondary">{item.year}</span>
                {index < 3 ? <Trophy className="text-primary" size={21} /> : <Award className="text-secondary/80" size={21} />}
              </div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-primary">{item.category}</p>
              <h3 className="mt-2 text-2xl font-black leading-tight text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-text-muted">{item.event}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
