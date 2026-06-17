import Link from "next/link";
import Image from "next/image";
import { projects } from "@/src/data/projects";

export default function ProjectsPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Background Blur */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-0 h-125 w-125 rounded-full bg-primary-strong/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-125 w-125 rounded-full bg-secondary/10 blur-[120px]" />
      </div>

      <section className="container-layout relative py-40">
        <div className="mb-20 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-caption mb-4 text-primary">
              SELECTED WORKS
            </p>

            <h1 className="heading-display">
              Engineering
              <br />
              <span className="text-secondary-soft">
                Digital
              </span>
              <br />
              Experiences.
            </h1>

            <p className="text-body-lg mt-8 text-text-muted">
              A collection of frontend experiments,
              full-stack applications, and high-fidelity
              interfaces crafted with technical precision
              and creative flair.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className={`group glass block overflow-hidden rounded-4xl
              ${
                index === 0
                  ? "h-125"
                  : "h-100"
              }`}
            >
              <div className="relative h-full">
                <Image
                  src={project.heroImage}
                  alt={project.slug}
                  fill
                  className="object-cover opacity-40 transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />

                <div className="absolute bottom-0 left-0 p-8 md:p-10">
                  <div className="mb-5 flex gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] tracking-wider"
                      >
                        {tech.toUpperCase()}
                      </span>
                    ))}
                  </div>

                  <h2
                    className={`font-bold text-text ${
                      index === 0
                        ? "text-5xl"
                        : "text-4xl"
                    }`}
                  >
                    {project.title}
                  </h2>

                  <p className="mt-4 max-w-xl text-text-muted">
                    {project.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}