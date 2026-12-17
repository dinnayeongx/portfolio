"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav className="fixed left-1/2 top-3 z-50 flex w-[calc(100%-24px)] max-w-300 -translate-x-1/2 items-center justify-between rounded-2xl border border-white/10 bg-[#0b1020]/85 px-4 py-3 shadow-[0_8px_40px_rgba(0,0,0,.25)] backdrop-blur-2xl sm:top-5 sm:w-[92%] sm:rounded-full sm:px-7">
      <Link href="/#home" className="relative z-20 text-base font-black tracking-tight text-primary sm:text-xl">
        ANNISA MAULIDINA
      </Link>

      <div className="hidden items-center gap-4 xl:gap-5 lg:flex">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href} className="text-sm text-white/75 transition hover:text-secondary">
            {item.label}
          </Link>
        ))}
      </div>

      <div className="hidden items-center gap-4 xl:gap-5 lg:flex">
        <Link href="/Resume_Annisa_Maulidina.pdf" target="_blank" className="btn-primary hidden h-11! px-5! text-[10px] sm:inline-flex">
          Download CV
        </Link>

        <Link href="https://canva.link/oipen202eycvfmy" target="_blank" className="btn-primary hidden h-11! px-5! text-[10px] sm:inline-flex">
          Portfolio
        </Link>
      </div>

      <button
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
        className="relative z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-secondary/40 lg:hidden"
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {menuOpen && (
        <div id="mobile-navigation" className="absolute left-0 right-0 top-[calc(100%+10px)] rounded-2xl border border-white/10 bg-[#0b1020]/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-4 py-3 text-sm text-white/85 transition hover:bg-white/5 hover:text-secondary">
                {item.label}
              </Link>
            ))}
            <Link href="/Resume_Annisa_Maulidina.pdf" target="_blank" onClick={() => setMenuOpen(false)} className="btn-primary mt-3 w-full h-11!">
              Download CV
            </Link>
            <Link href="https://canva.link/oipen202eycvfmy" target="_blank" onClick={() => setMenuOpen(false)} className="btn-primary mt-3 w-full h-11!">
              Portfolio
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}