import { ArrowUpRight } from "lucide-react";
import { projects } from "@/src/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="container-layout py-40"
    >
      <div className="mb-24 flex items-end justify-between">
        <div>
          <p className="text-caption mb-4 text-secondary">
            FEATURED WORK
          </p>

          <h2 className="heading-section">
            Featured{" "}
            <span className="text-primary">
              Projects
            </span>
          </h2>
        </div>

        <button className="btn-secondary hidden md:block" onClick={() => window.location.href = "/projects"}>
          VIEW ARCHIVE
        </button>
      </div>

      <div className="space-y-40">
        {projects.slice(0, 3).map((project, index) => ( 
          <article
            key={project.title}
            className={`
              grid items-center gap-16 lg:grid-cols-12
              ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}
            `}
          >
            {/* IMAGE */}
            <div className="lg:col-span-7">
              <div className="glass overflow-hidden rounded-4xl group">
                <img
                  src={project.heroImage}
                  alt={project.slug}
                  className="
                    aspect-16/10
                    w-full
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-105
                  "
                />
              </div>
            </div>

            {/* CONTENT */}
            <div className="lg:col-span-5">
              <div className="mb-6 flex flex-wrap gap-3">
                <span
                  className="
                    glass
                    rounded-full
                    px-4
                    py-2
                    text-xs
                    tracking-[0.15em]
                    text-secondary
                  "
                >
                  {project.tech[0]}
                </span>

                <span
                  className="
                    glass
                    rounded-full
                    px-4
                    py-2
                    text-xs
                    tracking-[0.15em]
                    text-primary
                  "
                >
                  {project.type}
                </span>
              </div>

              <h3
                className="
                  text-5xl
                  font-black
                  tracking-tight
                  md:text-6xl
                "
              >
                {project.title}
              </h3>

              <p
                className="
                  mt-8
                  text-lg
                  leading-relaxed
                  text-text-muted
                "
              >
                {project.description}
              </p>

              <button
                className="
                  mt-10
                  flex
                  items-center
                  gap-3
                  font-semibold
                  text-secondary
                  transition
                  hover:gap-5
                "
                onClick={() => window.location.href = `/projects/${project.slug}`}
              >
                CASE STUDY

                <ArrowUpRight size={20} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}