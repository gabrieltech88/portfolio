import styles from "./HeaderSection.module.css";

interface HeaderSectionProps {
    title: string;
    secondLine?: string;
    index: string;
    subtitle?: string;
}

export default function HeaderSection({ title, secondLine, index, subtitle }: HeaderSectionProps) {
    return (
        <div className={styles.heading} data-section-intro>
            <span className="eyebrow">{index}</span>
            <h2>
                <span className={styles.line}><span data-heading-line>{title}{!secondLine && <em>.</em>}</span></span>
                {secondLine && <>{" "}<span className={styles.line}><span data-heading-line>{secondLine}<em>.</em></span></span></>}
            </h2>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
    );
}
