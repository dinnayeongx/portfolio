import Link from "next/link";

export function Navbar() {
    return (
        <nav className="fixed top-6 left-1/2 z-50 flex w-[90%] max-w-300 -translate-x-1/2 items-center justify-between rounded-full border border-white/10 bg-surface/40 px-8 py-3 backdrop-blur-2xl glow-pink">
        <div className="text-2xl font-black tracking-tight text-primary">
            ANNISA MAULIDINA
        </div>

        <div className="hidden gap-8 md:flex">
            <Link href="/">Home</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/#contact">Contact</Link>
        </div>

        <Link
        href="/Resume_Annisa_Maulidina.pdf"
        target="_blank"
        className="btn-primary"
        >
            Download CV
        </Link>
        </nav>
    );
}