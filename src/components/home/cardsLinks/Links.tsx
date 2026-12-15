import Link from "next/link";
import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiBookOpen, FiBriefcase, FiGithub, FiInstagram, FiMail } from "react-icons/fi";

type LinkItem = {
    id: string;
    title: string;
    description: string;
    href?: string;
    icon: IconType;
    color: string;
    featured?: boolean;
    external?: boolean;
};

const links: LinkItem[] = [
    { id: "portfolio", title: "Portfólio", description: "Conheça meus projetos, experiências e soluções digitais.", href: "https://wendellbonucci.vercel.app", icon: FiBriefcase, color: "#8bc5ff", featured: true, external: true },
    { id: "github", title: "GitHub", description: "Repositórios, código e projetos de software.", href: "https://github.com/WendelBonucci", icon: FiGithub, color: "#c3d2e7", external: true },
    { id: "email", title: "E-mail", description: "Entre em contato para projetos e parcerias.", href: "mailto:wendellbonucci@gmail.com", icon: FiMail, color: "#8bc5ff" },
    { id: "instagram", title: "Instagram", description: "Minha rotina, ideias e bastidores.", href: "https://instagram.com/srrwende.ll", icon: FiInstagram, color: "#e9a3cc", external: true },
    { id: "ebook", title: "Meu E-book", description: "Um novo conteúdo está sendo preparado.", icon: FiBookOpen, color: "#e9c18b" },
];

function LinkCard({ item }: { item: LinkItem }) {
    const Icon = item.icon;
    const style = { "--link-accent": item.color } as CSSProperties;
    const className = ["link-card", item.featured && "link-card--featured", !item.href && "link-card--pending"].filter(Boolean).join(" ");

    const content = (
        <>
            <span className="link-icon"><Icon size={22} aria-hidden="true" /></span>
            <div className="link-copy">
                <h3 className="link-title">{item.title}</h3>
                <p className="link-description">{item.description}</p>
                {!item.href && <span className="link-status">Em breve</span>}
            </div>
            {item.href && <FiArrowUpRight className="link-arrow" size={19} aria-hidden="true" />}
        </>
    );

    if (!item.href) return <div className={className} style={style}>{content}</div>;

    return (
        <Link href={item.href} prefetch={false} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className={className} style={style}>
            {content}
            {item.external && <span className="sr-only">Abre em nova aba.</span>}
        </Link>
    );
}

export default function Links() {
    return (
        <section aria-labelledby="links-heading" className="links-section">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Conexões</p>
                    <h2 id="links-heading">Explore meus links</h2>
                </div>
                <span className="section-note">Projetos, redes e contato</span>
            </div>
            <div className="links-grid">
                {links.map((item) => <LinkCard key={item.id} item={item} />)}
            </div>
        </section>
    );
}
