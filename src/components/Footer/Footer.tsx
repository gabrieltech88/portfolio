import { LuArrowUp } from "react-icons/lu";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <span className={styles.signature}>Gabriel Ramos</span>
            <span>© 2026 Gabriel Ramos</span>
            <a href="#hero">Voltar ao topo <LuArrowUp aria-hidden /></a>
        </footer>
    );
}
