import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiBookOpen, FiBriefcase, FiCode, FiGithub, FiInstagram, FiMail, FiTrendingUp } from "react-icons/fi";

type LinkItem = {
    id: string;
    title: string;
    description: string;
    href?: string;
    icon: IconType;
    wide?: boolean;
    external?: boolean;
};

const links: LinkItem[] = [
    { id: "axion", title: "Axion Finance", description: "Organize suas finanças, acompanhe vencimentos e gerencie tarefas em um só lugar.", href: "https://www.axionfinance.ia.br/", icon: FiTrendingUp, wide: true, external: true },
    { id: "email", title: "E-mail", description: "Vamos conversar sobre projetos e parcerias.", href: "mailto:wendellbonucci@gmail.com", icon: FiMail },
    { id: "instagram", title: "Instagram", description: "Minha rotina, ideias e bastidores.", href: "https://instagram.com/srrwende.ll", icon: FiInstagram, external: true },
    { id: "portfolio", title: "Portfólio", description: "Projetos, código e soluções digitais.", href: "https://wendellbonucci.vercel.app", icon: FiBriefcase, external: true },
    { id: "ebook", title: "Meu E-book", description: "Um novo conteúdo está sendo preparado.", icon: FiBookOpen },
    { id: "github", title: "GitHub", description: "Repositórios e projetos de software.", href: "https://github.com/WendelBonucci", icon: FiGithub, wide: true, external: true },
];

function LinkCard({ item }: { item: LinkItem }) {
    const Icon = item.icon;
    const className = ["link-card", item.id === "axion" && "link-card--axion", item.wide && "link-card--wide", !item.href && "link-card--pending"].filter(Boolean).join(" ");

    const content = (
        <>
            <span className="link-icon"><Icon size={20} aria-hidden="true" /></span>
            <div className="link-copy">
                <h3 className="link-title">{item.title}</h3>
                <p className="link-description">{item.description}</p>
                {item.href ? <span className="link-action">{item.id === "email" ? "Enviar e-mail" : "Acessar"}</span> : <span className="link-status">Em breve</span>}
            </div>
            {item.href && <FiArrowUpRight className="link-arrow" size={18} aria-hidden="true" />}
        </>
    );

    if (!item.href) return <div className={className}>{content}</div>;

    return (
        <Link href={item.href} prefetch={false} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className={className}>
            {content}
            {item.external && <span className="sr-only">Abre em nova aba.</span>}
        </Link>
    );
}

export default function Links() {
    return (
        <section aria-labelledby="links-heading" className="links-section">
            <div className="section-heading">
                <FiCode size={16} aria-hidden="true" />
                <h2 id="links-heading">Explore meus links</h2>
            </div>
            <div className="links-grid">
                {links.map((item) => <LinkCard key={item.id} item={item} />)}
            </div>
        </section>
    );
}
