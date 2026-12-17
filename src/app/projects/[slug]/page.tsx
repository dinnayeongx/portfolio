import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/src/data/projects";
import { Navbar } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetailPage({
  params,
}: Props) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="relative overflow-hidden">
        <Navbar />
      {/* Hero */}
      <section className="container-layout pt-32">
        <div className="glass overflow-hidden rounded-4xl border border-white/10">
          <div className="relative flex min-h-90 items-end sm:min-h-120 lg:min-h-137.5">
            {project.heroImage ? (
              <Image
                src={project.heroImage}
                alt={`${project.title} preview`}
                fill
                sizes="100vw"
                className="object-cover opacity-60"
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,122,217,.22),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(125,231,255,.2),transparent_45%),#101827]" />
            )}

            <div className="absolute inset-0 bg-linear-to-t from-background via-background/40 to-transparent" />

            <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12">
              <h1 className="heading-display neon-text wrap-break-word uppercase">
                {project.title}
              </h1>

              <div className="mt-4 flex flex-wrap gap-2 text-xs sm:gap-3 sm:text-sm">
                <span className="text-secondary">{project.role}{project.year ? ` • ${project.year}` : ""}</span>
                {project.tech.length > 0 && <span className="text-text-muted">{project.tech.join(" • ")}</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="container-layout pt-14 sm:pt-24">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="heading-section mb-6 text-primary">
              Project Overview
            </h2>

            <p className="text-body-lg text-text-muted">
              {project.overview}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.links.live && (
                <Link href={project.links.live} target="_blank" rel="noreferrer" className="btn-primary">Live Preview</Link>
              )}
              {project.links.github && (
                <Link href={project.links.github} target="_blank" rel="noreferrer" className="btn-secondary">GitHub</Link>
              )}
              {project.links.figma && (
                <Link href={project.links.figma} target="_blank" rel="noreferrer" className="btn-secondary">Figma</Link>
              )}
              {!project.links.live && !project.links.github && !project.links.figma && (
                <p className="text-sm text-text-muted">Public demo or repository link is not available yet.</p>
              )}
            </div>
          </div>

          <div className="glass rounded-3xl p-6 sm:rounded-4xl sm:p-10">
            <h2 className="heading-section mb-8 text-secondary">
              My Contributions
            </h2>

            <div className="space-y-8">
              {project.contributions.map((item) => (
                <div key={item.title}>
                  <h3 className="mb-2 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-text-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenge */}
      <section className="container-layout pt-14 sm:pt-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="heading-section mb-6 text-primary">
              Technical Challenges
            </h2>

            <div className="rounded-4xl border-l-2 border-primary/30 bg-primary/5 p-8">
              <p className="text-text-muted">
                {project.challenge}
              </p>
            </div>
          </div>

          <div>
            <h2 className="heading-section mb-6 text-secondary">
              Tech Stack
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.tech.map((tech) => (
                <div
                  key={tech}
                  className="glass rounded-full px-5 py-2 text-sm"
                >
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="container-layout py-14 sm:py-20 lg:py-24">
          <div className="mb-8 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-caption mb-3 text-secondary">INSIDE THE PROJECT</p>
              <h2 className="heading-section text-primary">The Interface</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
            {project.gallery.map((image, index) => {
              const isPortrait = image.orientation === "portrait";
              const isSquare = image.orientation === "square";

              return (
                <figure
                  key={image.src}
                  className={`glass mx-auto w-full overflow-hidden rounded-2xl p-2 sm:rounded-3xl sm:p-3 ${
                    isPortrait ? "max-w-[320px]" : isSquare ? "max-w-120" : "max-w-none"
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-black/20 sm:rounded-2xl ${
                      isPortrait ? "aspect-9/16" : isSquare ? "aspect-square" : "aspect-video"
                    }`}
                  >
                    <Image
                      src={image.src}
                      alt={`${project.title} interface view ${index + 1}`}
                      fill
                      sizes={isPortrait
                        ? "(max-width: 640px) 90vw, 320px"
                        : "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"}
                      className={isPortrait ? "object-contain" : "object-cover transition duration-500 hover:scale-[1.02]"}
                    />
                  </div>
                  <figcaption className="px-2 pb-1 pt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/40 sm:text-xs">
                    {String(index + 1).padStart(2, "0")} / {String(project.gallery.length).padStart(2, "0")}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      )}
      
        <Footer />
    </main>
  );
}