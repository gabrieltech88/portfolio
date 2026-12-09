import styles from "./Degree.module.css";

interface DegreeProps {
    course: string;
    institution: string;
    period: string;
    details?: string;
    inProgress?: boolean;
    logo: string;
}

export default function Degree({ course, institution, period, details, inProgress, logo }: DegreeProps) {
    return (
        <article className={styles.degree} data-reveal>
            <div className={styles.mark} aria-hidden>
                <img src={logo} alt="" width="100" height="42" loading="lazy" decoding="async" />
            </div>
            <div className={styles.copy}>
                <h4>{course}</h4>
                <p>{institution}</p>
                <small>{period}</small>
            </div>
            {inProgress ? <span className="status">Em andamento</span> : details && <span className={styles.details}>{details}</span>}
        </article>
    );
}
