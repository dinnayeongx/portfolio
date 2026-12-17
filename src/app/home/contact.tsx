import { Mail, Map } from "lucide-react";

export function Contact() {
  return (
    <section
        id="contact"
        className="mx-auto max-w-7xl px-6 pb-20"
      >
        <div className="glass-card relative overflow-hidden rounded-[40px] p-10 md:p-20">
          <div className="absolute right-[-10%] top-[-20%] h-96 w-96 rounded-full bg-primary/20 blur-[140px]" />

          <div className="relative z-10 grid gap-20 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.25em] text-secondary">
                Contact
              </p>

              <h2 className="text-5xl font-bold leading-none md:text-7xl">
                Let’s build the{" "}
                <span className="text-primary">Future.</span>
              </h2>

              <p className="mt-8 max-w-lg text-lg leading-relaxed text-on-surface-variant">
                Open for freelance projects and collaborations to create
                immersive digital experiences.
              </p>

            </div>
            <div className="space-y-6">
              <div className="mt-10 flex items-center gap-3 text-on-surface">
                <Map className="text-secondary" />
                Malang, Indonesia
              </div>
              <div className="mt-10 flex items-center gap-3 text-on-surface">
                <Mail className="text-primary" />
                annisamaulidina12@gmail.com
              </div>
              <button className="btn-primary w-full justify-center" 
              onClick={() => window.open("mailto:annisamaulidina12@gmail.com") }>
                Send Message
              </button>
            </div>
          </div>
        </div>
      </section>
  );
}