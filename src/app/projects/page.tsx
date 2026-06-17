"use client";

import { Navbar } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import ProjectsPage from "@/src/components/project/projects-page";

export default function HomePage() {
  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[-10%] top-[-5%] h-125 w-125 rounded-full bg-primary/20 blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-125 w-125rounded-full bg-secondary/20 blur-[140px]" />
      </div>

      <Navbar />

      <ProjectsPage />

      <Footer />
    </main>
  );
}