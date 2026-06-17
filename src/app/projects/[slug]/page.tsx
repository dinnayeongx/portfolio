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
        <div className="glass overflow-hidden rounded-[32px] border border-white/10">
          <div className="relative h-[550px]">
            <Image
              src={project.heroImage}
              alt={project.title}
              fill
              className="object-cover opacity-60"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

            <div className="absolute bottom-12 left-12">
              <h1 className="heading-display neon-text uppercase">
                {project.title}
              </h1>

              <div className="mt-4 flex flex-wrap gap-3 text-caption">
                <span className="text-secondary">
                  {project.role} • {project.year}
                </span>

                <span className="text-text-muted">
                  {project.tech.join(" • ")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="container-layout pt-24">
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
                <Link
                  href={project.links.live}
                  className="btn-primary"
                >
                  Live Preview
                </Link>
              )}

              {project.links.github && (
                <Link
                  href={project.links.github}
                  className="btn-secondary"
                >
                  GitHub
                </Link>
              )}

              {project.links.figma && (
                <Link
                  href={project.links.figma}
                  className="btn-secondary"
                >
                  Figma
                </Link>
              )}
            </div>
          </div>

          <div className="glass rounded-[32px] p-10">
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
      <section className="container-layout pt-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="heading-section mb-6 text-primary">
              Technical Challenges
            </h2>

            <div className="rounded-[32px] border-l-2 border-primary/30 bg-primary/5 p-8">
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

      {/* Interface */}
      <section className="container-layout py-32">
        <h2 className="heading-section mb-16 text-center">
          The Interface
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="glass overflow-hidden rounded-[32px] lg:col-span-2">
            <Image
              src={project.gallery[0]}
              alt={project.title}
              width={1200}
              height={800}
              className="w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-6">
            {project.gallery[1] && (
              <div className="glass overflow-hidden rounded-[32px]">
                <Image
                  src={project.gallery[1]}
                  alt={project.title}
                  width={500}
                  height={500}
                  className="w-full object-cover"
                />
              </div>
            )}

            {project.gallery[2] && (
              <div className="glass overflow-hidden rounded-[32px]">
                <Image
                  src={project.gallery[2]}
                  alt={project.title}
                  width={500}
                  height={500}
                  className="w-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>
      
        <Footer />
    </main>
  );
}