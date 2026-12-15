import { FiCode } from "react-icons/fi";

export default function Footer() {
    return (
        <footer className="site-footer">
            <span className="footer-icon" aria-hidden="true"><FiCode size={16} /></span>
            <p>© <strong>Wendell Bonucci</strong></p>
            <p>Ideias em código. Projetos em movimento.</p>
        </footer>
    );
}
