import type { ReactNode } from "react";
import styles from "./Project.module.css";

interface ProjectProps {
    number: string;
    title: string;
    description: string;
    highlights: string[];
    stack: string[];
    category: string;
    image?: { src: string; alt: string; width: number; height: number };
    visual?: ReactNode;
}

export default function Project({ number, title, description, highlights, stack, category, image, visual }: ProjectProps) {
    return (
        <article className={styles.project}>
            <div className={styles.copy}>
                <div className={styles.metadata}>
                    <span className={styles.number}>{number}</span>
                    <span className={"eyebrow " + styles.category}>{category}</span>
                </div>
                <h3>{title}</h3>
                <p className={styles.description}>{description}</p>
                <ul className={styles.highlights} aria-label={"Destaques de " + title}>
                    {highlights.map(item => <li key={item}>{item}</li>)}
                </ul>
                <ul className="tags" aria-label={"Tecnologias de " + title}>
                    {stack.map(item => <li key={item}>{item}</li>)}
                </ul>
            </div>
            <figure className={styles.stage}>
                {image ? (
                    <img className={styles.screen} {...image} loading="lazy" decoding="async" />
                ) : visual}
                <figcaption>{image ? "Captura original · trechos internos ocultados" : "Fluxo conceitual do agente"}</figcaption>
            </figure>
        </article>
    );
}
