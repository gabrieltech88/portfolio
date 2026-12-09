import type { Technology } from "./technologies";
import styles from "./SkillsCarousel.module.css";

export default function TechnologyBadge({ technology, featured = false }: { technology: Technology; featured?: boolean }) {
    const { name, logo, Icon, area } = technology;
    return (
        <span className={featured ? styles.signature : styles.badge}>
            {logo && <img className={styles.logo} src={logo} alt="" width="49" height="49" loading="lazy" decoding="async" />}
            {Icon && <Icon className={styles.logo} aria-hidden />}
            <span>{name}</span>
            {featured && area && <small>{area}</small>}
        </span>
    );
}
