import { FiCode } from "react-icons/fi";

export default function Footer() {
    return (
        <footer className="site-footer">
            <p>© <strong>Wendell Bonucci</strong></p>
            <p className="footer-tag"><FiCode size={15} aria-hidden="true" /> Ideias em código. Projetos em movimento.</p>
        </footer>
    );
}
