import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/src/data/projects";

export function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  return (
    <section id="projects" className="container-layout scroll-mt-28 py-16 sm:py-28">
      <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:mb-20 sm:flex-row sm:items-end">
        <div>
          <p className="text-caption mb-4 text-secondary">FEATURED PROJECTS</p>
          <h2 className="heading-section">Featured <span className="text-primary">Projects</span></h2>
        </div>
        <Link href="/projects" className="btn-secondary hidden md:inline-flex">VIEW ALL PROJECTS</Link>
      </div>

      <div className="space-y-20 sm:space-y-32">
        {featuredProjects.map((project, index) => (
          <article key={project.slug} className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Link href={`/projects/${project.slug}`} className="lg:col-span-7">
              <div className="glass group relative flex aspect-16/10 items-center justify-center overflow-hidden rounded-3xl sm:rounded-4xl">
                {project.heroImage ? (
                  <img src={project.heroImage} alt={`${project.title} preview`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_25%_25%,rgba(255,122,217,.24),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(125,231,255,.2),transparent_45%),#101827] p-6 text-center">
                    <span className="text-caption text-secondary">PROJECT PREVIEW</span>
                    <span className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">{project.title}</span>
                  </div>
                )}
              </div>
            </Link>

            <div className="lg:col-span-5">
              <div className="mb-5 flex flex-wrap gap-2">
                {project.tech.slice(0, 3).map((tech) => (
                  <span key={tech} className="glass rounded-full px-3 py-2 text-[10px] tracking-wider text-secondary sm:text-xs">{tech}</span>
                ))}
                <span className="glass rounded-full px-3 py-2 text-[10px] tracking-wider text-primary sm:text-xs">{project.type}</span>
              </div>
              <h3 className="wrap-break-word text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">{project.title}</h3>
              <p className="mt-5 text-sm leading-7 text-text-muted sm:mt-7 sm:text-base">{project.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-white/45">{project.role}{project.year ? ` · ${project.year}` : ""}</p>
              <Link href={`/projects/${project.slug}`} className="mt-7 inline-flex items-center gap-3 font-semibold text-secondary transition hover:gap-5 sm:mt-9">
                SEE DETAILS <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-12 flex justify-center md:hidden">
        <Link href="/projects" className="btn-secondary">VIEW ALL PROJECTS</Link>
      </div>
    </section>
  );
}