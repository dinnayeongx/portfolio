"use client";

import { Award, ExternalLink } from "lucide-react";
import { CertificateData } from "@/src/data/certificates";

export function Certificate() {
  return (
    <section
      id="certificates"
      className="relative scroll-mt-28 overflow-hidden py-16 sm:py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,218,243,.08),transparent_50%)]" />

      <div className="container-layout relative z-10">
        <div className="mb-12 text-center sm:mb-14">
          <p className="text-caption mb-4 text-secondary">
            LEARNING & DEVELOPMENT
          </p>

          <h2 className="heading-section">
            Certificates &{" "}
            <span className="text-primary">Credentials</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
            Courses and learning milestones that complement my academic and
            project experience.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {CertificateData.map((cert) => (
            <article
              key={`${cert.title}-${cert.issuer}`}
              className="glass flex min-h-28 items-start gap-4 rounded-3xl border border-white/5 p-6 transition hover:-translate-y-1 hover:border-primary/20 sm:p-7"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <Award size={22} />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-bold leading-snug text-white sm:text-lg">
                  {cert.title}
                </h3>

                <p className="mt-2 text-sm text-text-muted">
                  {cert.issuer}
                  {cert.year ? ` • ${cert.year}` : ""}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="https://drive.google.com/drive/folders/1n-1b7YxTonT3U5O3WsNvKm9XRAatrIrc?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-primary/30 bg-primary/10 px-7 py-3.5 text-sm font-semibold text-primary transition hover:border-primary hover:bg-primary/20"
          >
            View All Certificates
            <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}