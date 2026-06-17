export function Footer() {
    return (
        <footer className="border-t border-white/5 py-10">
            <div className="container-layout flex flex-col items-center justify-between gap-6 md:flex-row">
                <div className="text-2xl font-black tracking-tight text-primary">
                    ANNISA MAULIDINA
                </div>

                <div className="flex gap-6 text-white/60">
                    <a href="https://github.com/dinnayeongx" target="_blank" rel="noopener noreferrer">
                        Github
                    </a>
                    <a href="https://www.linkedin.com/in/annisa-maulidina-b23349321/" target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    <a href="https://www.instagram.com/dinannisaa_" target="_blank" rel="noopener noreferrer">
                        Instagram
                    </a>
                </div>
            </div>
        </footer>
    );
}