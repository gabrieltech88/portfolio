import { LuCodeXml } from "react-icons/lu";
import ActionLink from "@/components/ActionLink/ActionLink";
import image from "@/assets/IMG_7302.webp";
import styles from "./Hero.module.css";

export default function Hero() {
    return (
        <section id="hero" className={styles.hero} tabIndex={-1} aria-labelledby="hero-title">
            <div className={styles.ambient} aria-hidden data-ambient="hero" />
            <div className={styles.masthead}>
                <span className="eyebrow">Portfólio / 2026</span>
                <span className="editorial-note">Software · Cloud · IA</span>
            </div>
            <div className={styles.identity}>
                <p className={"eyebrow " + styles.role} data-intro="label">Desenvolvedor de Software</p>
                <h1 id="hero-title" className={styles.name}>
                    <span><span data-intro="name">Gabriel</span></span>{" "}
                    <span><span data-intro="name">Ramos<em>.</em></span></span>
                </h1>
            </div>
            <div className={styles.copy}>
                <p data-intro="copy">Desenvolvedor de software com foco em C# e .NET, construindo aplicações, APIs e soluções de automação. Experiência em infraestrutura e telecomunicações, com atuação em agentes de IA e aprendizado contínuo em cloud.</p>
                <div className={styles.actions} data-intro="action">
                    <ActionLink variant="primary" href="#projects">Ver projetos</ActionLink>
                    <ActionLink href="#contact">Contato</ActionLink>
                </div>
            </div>
            <figure className={styles.portrait}>
                <div className={styles.frame}>
                    <div className={styles.mask} data-intro="photo">
                        <img className={styles.photo} src={image} alt="Gabriel Ramos na praia" fetchPriority="high" />
                    </div>
                </div>
                <figcaption className={styles.balloon} data-intro="balloon">
                    <LuCodeXml aria-hidden />
                    <span><strong>Software &amp; IA</strong><small>Construindo soluções reais</small></span>
                </figcaption>
                <span className={"editorial-note " + styles.portraitIndex}>01 / Sobre mim</span>
            </figure>
        </section>
    );
}
