import "./globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
    title: "Wendell Bonucci | Perfil Profissional",
    description: "Conheça Wendell Bonucci, seus projetos, redes sociais e trabalho com desenvolvimento de software, análise de dados e soluções digitais.",
    keywords: ["Wendell Bonucci", "Desenvolvimento de Software", "Full-Stack", "Análise de Dados", "Next.js", "React", "TypeScript", "Fortaleza"],
    authors: [{ name: "Wendell Bonucci", url: "https://wendellbonucci.vercel.app/" }],
    creator: "Wendell Bonucci",
    icons: { icon: "/images/wb.svg" },
    openGraph: {
        title: "Wendell Bonucci | Perfil Profissional",
        description: "Projetos, tecnologia e conexões profissionais em um só lugar.",
        siteName: "Wendell Bonucci",
        locale: "pt_BR",
        type: "website",
    },
    twitter: {
        card: "summary",
        title: "Wendell Bonucci | Perfil Profissional",
        description: "Projetos, tecnologia e conexões profissionais em um só lugar.",
    },
    robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="pt-BR">
            <body>
                <div className="site-shell">
                    {children}
                    <Footer />
                </div>
            </body>
        </html>
    );
}
