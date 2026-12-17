import Link from "next/link";
import Image from "next/image";
import { projects } from "@/src/data/projects";

export default function ProjectsPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 right-0 h-125 w-125 rounded-full bg-primary-strong/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-125 w-125 rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <section className="container-layout relative py-28 sm:py-40">
        <div className="mb-12 max-w-3xl sm:mb-20">
          <p className="text-caption mb-4 text-primary">SELECTED PROJECTS</p>
          <h1 className="heading-display">Engineering <span className="text-secondary-soft">Digital</span> Experiences.</h1>
          <p className="text-body-lg mt-6 max-w-2xl text-sm sm:mt-8 sm:text-lg">
            A collection of frontend experiments, full-stack applications, mobile products, and collaborative projects.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Link key={project.slug} href={`/projects/${project.slug}`} className="group glass relative flex min-h-80 flex-col justify-end overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 hover:border-white/20 sm:min-h-96 sm:rounded-4xl sm:p-8">
              {project.heroImage ? (
                <Image src={project.heroImage} alt={`${project.title} preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-50" />
              ) : (
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,122,217,.18),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(125,231,255,.16),transparent_45%),#101827]" />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />
              <div className="relative z-10">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[9px] tracking-wider text-white/80">{tech.toUpperCase()}</span>
                  ))}
                  <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[9px] tracking-wider text-secondary">{project.type.toUpperCase()}</span>
                  {project.featured && <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[9px] tracking-wider text-primary">FEATURED</span>}
                </div>
                <h2 className="wrap-break-word text-3xl font-bold text-white transition group-hover:text-secondary sm:text-4xl">{project.title}</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-text-muted">{project.description}</p>
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-white/45">{project.role}{project.year ? ` · ${project.year}` : ""}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}