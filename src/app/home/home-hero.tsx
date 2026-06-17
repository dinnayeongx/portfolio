import { Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function HomeHero() {
  return (
    <section
        id="home"
        className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-32"
      >
        <div className="grid items-center gap-20 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary/20 bg-secondary/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-secondary">
              <Sparkles className="h-4 w-4" />
              Available For Freelance
            </div>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-[0.95] tracking-[-0.04em] text-white md:text-7xl">
              Front <span className="text-primary">End</span>
              <br />
              Developer.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-on-surface-variant">
              I build immersive, high-performance interfaces that combine
              technical precision with cinematic visual experiences.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link className="btn-primary" href="/projects">
                View Projects
              </Link>

              <Link className="btn-secondary" href="/#about">
                About Me
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-primary/20 blur-[120px]" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-secondary/20 blur-[120px]" />

            <div className="glass-card relative rotate-2 overflow-hidden rounded-4xl p-4 transition duration-500 hover:rotate-0">
              <Image
                width={500}
                height={500}
                src="/Pic_Dina.jpeg"
                alt="Developer"
                className="aspect-square w-full rounded-[24px] object-cover transition duration-700"
              />

              <div className="glass-card absolute bottom-6 right-6 rounded-3xl px-6 py-5">
                <p className="text-3xl font-bold text-secondary">2+</p>
                <span className="text-sm text-on-surface-variant">
                  Years Experience
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}