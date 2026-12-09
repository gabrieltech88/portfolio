import styles from "./Experience.module.css";

interface ExperienceProps {
    role: string;
    company: string;
    description: string;
    skills: string[];
    date: string;
    current?: boolean;
}

export default function Experience({ role, company, description, skills, date, current }: ExperienceProps) {
    return (
        <article className={styles.experience} data-reveal>
            <div className={styles.meta}>
                <p className={styles.date}>{date}</p>
                {current && <span className="status">Atuação atual</span>}
            </div>
            <h3>{role}</h3>
            <p className={styles.company}>{company}</p>
            <p className={styles.description}>{description}</p>
            <ul className="tags" aria-label={"Competências em " + role}>
                {skills.map(skill => <li key={skill}>{skill}</li>)}
            </ul>
        </article>
    );
}
