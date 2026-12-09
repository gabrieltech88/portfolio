import styles from "./Course.module.css";

interface CourseProps {
    name: string;
    institution: string;
    number: string;
}

export default function Course({ name, institution, number }: CourseProps) {
    return (
        <article className={styles.course} data-reveal>
            <span className={styles.number} aria-hidden>{number}</span>
            <h4>{name}</h4>
            <span className={styles.institution}>{institution}</span>
        </article>
    );
}
