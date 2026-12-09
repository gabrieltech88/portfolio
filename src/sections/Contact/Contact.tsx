import { LuArrowUpRight } from "react-icons/lu";
import ActionLink from "@/components/ActionLink/ActionLink";
import SectionBackground from "@/components/SectionBackground/SectionBackground";
import styles from "./Contact.module.css";

export default function Contact() {
    return (
        <SectionBackground id="contact" className={styles.contact}>
            <div className={styles.ambient} aria-hidden data-ambient="contact" />
            <div className={styles.edges}>
                <span className="eyebrow">07 / Vamos conversar</span>
                <span className="editorial-note">Software · Cloud · IA</span>
            </div>
            <div className={styles.copy} data-section-intro>
                <h2>
                    <span className={styles.line}><span data-heading-line>Vamos construir algo</span></span>{" "}
                    <span className={styles.line}><span data-heading-line>incrível juntos<em>?</em></span></span>
                </h2>
                <p>Estou sempre aberto a discutir novas oportunidades, arquiteturas desafiadoras ou projetos interessantes.</p>
                <div className={styles.actions} data-section-actions>
                    <ActionLink variant="primary" href="mailto:gabrieltech@gmail.com">Entrar em contato</ActionLink>
                    <ActionLink href="https://www.linkedin.com/in/gabriel-ramos-a4524526a" target="_blank" rel="noreferrer">LinkedIn</ActionLink>
                </div>
            </div>
            <div className={styles.edges}>
                <span>Gabriel Ramos / São Paulo, Brasil</span>
                <a href="https://github.com/gabrieltech88" target="_blank" rel="noreferrer">GitHub <LuArrowUpRight aria-hidden /></a>
            </div>
        </SectionBackground>
    );
}
