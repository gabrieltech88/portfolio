import type { ReactNode } from "react";
import styles from "./SectionBackground.module.css";

interface SectionBackgroundProps {
    children: ReactNode;
    id: string;
    className?: string;
}

export default function SectionBackground({ children, id, className = "" }: SectionBackgroundProps) {
    return <section id={id} tabIndex={-1} className={styles.sectionBackground + " " + className}>{children}</section>;
}
