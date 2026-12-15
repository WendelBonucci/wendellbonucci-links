import Hero from "./hero/Hero";
import Links from "./cardsLinks/Links";

export default function HomeMain() {
    return (
        <>
            <header className="site-header">
                <div className="site-brand">
                    <span className="brand-mark" aria-hidden="true">WB</span>
                    Wendell Bonucci
                </div>
                <span className="site-index">Perfil pessoal</span>
            </header>
            <main>
                <Hero />
                <Links />
            </main>
        </>
    );
}
