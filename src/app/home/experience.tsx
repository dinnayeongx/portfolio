"use client";

import { useState } from "react";
import { ExperienceData } from "@/src/data/experience";
import { ChevronDown, ChevronUp } from "lucide-react";

export function Experience() {
  const [expanded, setExpanded] = useState(false);
  const visibleExperiences = expanded ? ExperienceData : ExperienceData.slice(0, 6);

  return (
    <section id="experience" className="relative scroll-mt-28 py-16 sm:py-28">
      <div className="container-layout">
        <div className="mb-12 text-center sm:mb-16">
          <p className="text-caption mb-4 text-primary">EXPERIENCE & INVOLVEMENT</p>
          <h2 className="heading-section">Beyond the <span className="text-secondary">Code</span></h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-text-muted sm:text-base">
            A collection of technical, organizational, mentoring, and leadership experiences that shaped how I build and collaborate.
          </p>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute bottom-6 left-3.75 top-6 w-px bg-linear-to-b from-primary/70 via-secondary/40 to-transparent sm:left-4.75" />
          <div className="space-y-5">
            {visibleExperiences.map((job) => (
              <article key={`${job.title}-${job.organization}`} className="relative pl-10 sm:pl-14">
                <span className="absolute left-2.5 top-7 h-3 w-3 rounded-full border-2 border-background bg-primary shadow-[0_0_16px_rgba(255,122,217,.7)] sm:left-3.5" />
                <div className="glass rounded-2xl border border-white/5 p-5 transition hover:border-secondary/20 sm:rounded-3xl sm:p-7">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-wide text-secondary">{job.period}</span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] uppercase tracking-wider text-text-muted">{job.category}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug text-white sm:text-xl">{job.title}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{job.organization}</p>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{job.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {ExperienceData.length > 6 && (
          <div className="mt-9 flex justify-center">
            <button type="button" onClick={() => setExpanded((value) => !value)} className="btn-secondary gap-2 h-12!">
              {expanded ? "Show Less" : `View All ${ExperienceData.length} Experiences`}
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}