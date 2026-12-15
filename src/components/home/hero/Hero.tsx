import Image from "next/image";
import { FiBriefcase, FiCode, FiDatabase, FiMapPin } from "react-icons/fi";

const skills = [
    { label: "Desenvolvimento Full-Stack", icon: FiCode },
    { label: "Análise de Dados", icon: FiDatabase },
    { label: "Administração", icon: FiBriefcase },
];

export default function Hero() {
    return (
        <section aria-labelledby="profile-name" className="profile-card">
            <div className="profile-copy">
                <p className="eyebrow profile-kicker">Tecnologia &amp; negócios</p>
                <h1 id="profile-name" className="profile-name">Wendell Bonucci</h1>
                <p className="profile-role">Desenvolvimento de software &amp; dados</p>
                <div className="profile-meta">
                    <span>@srrwende.ll</span>
                    <span><FiMapPin size={14} aria-hidden="true" /> Fortaleza, CE</span>
                </div>
                <p className="profile-description">Transformo ideias, dados e processos em soluções digitais. Explore meus projetos, acompanhe minha trajetória e conecte-se comigo.</p>
                <ul className="profile-skills" aria-label="Áreas de atuação">
                    {skills.map(({ label, icon: Icon }) => (
                        <li key={label}><Icon size={14} aria-hidden="true" />{label}</li>
                    ))}
                </ul>
            </div>
            <div className="profile-avatar">
                <Image src="/images/wb.svg" alt="Monograma WB" width={144} height={144} unoptimized priority />
            </div>
        </section>
    );
}
