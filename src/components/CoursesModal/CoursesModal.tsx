import { useId, useState, type RefObject } from "react";
import { LuX } from "react-icons/lu";
import descomplica from "@/assets/descomplica-trimmed-small.png?no-inline";
import fiberschool from "@/assets/fiberschool-trimmed-small.png?no-inline";
import alura from "@/assets/alura-trimmed-small.png?no-inline";
import { areas, courses, institutions } from "./courses";
import styles from "./CoursesModal.module.css";

function normalize(text: string) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLocaleLowerCase("pt-BR");
}

interface CoursesModalProps {
    dialogRef: RefObject<HTMLDialogElement | null>;
    onClose: () => void;
}

export default function CoursesModal({ dialogRef, onClose }: CoursesModalProps) {
    const [query, setQuery] = useState("");
    const [institution, setInstitution] = useState("");
    const [area, setArea] = useState("");
    const titleId = useId();
    const logos = {
        Alura: alura,
        FiberSchool: fiberschool,
        Descomplica: descomplica,
    };
    const search = normalize(query.trim());
    const results = courses.filter(course =>
        (!institution || course.institution === institution)
        && (!area || course.area === area)
        && normalize([course.name, course.institution, course.area].join(" ")).includes(search),
    );

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            aria-labelledby={titleId}
            onClose={onClose}
            onKeyDown={event => {
                if (event.key === "Escape" && !event.defaultPrevented) {
                    event.preventDefault();
                    event.currentTarget.close();
                }
            }}
        >
            <div className={styles.header}>
                <div>
                    <p className="eyebrow">Formação complementar</p>
                    <h2 id={titleId}>Biblioteca de cursos</h2>
                </div>
                <button type="button" className="icon-button" aria-label="Fechar biblioteca" onClick={() => dialogRef.current?.close()}>
                    <LuX aria-hidden />
                </button>
            </div>
            <div className={styles.filters}>
                <label className={styles.search}>Pesquisar cursos
                    <input type="search" value={query} onChange={event => setQuery(event.target.value)} />
                </label>
                <label>Instituição
                    <select value={institution} onChange={event => setInstitution(event.target.value)}>
                        <option value="">Todas</option>
                        {institutions.map(name => <option key={name}>{name}</option>)}
                    </select>
                </label>
                <label>Área
                    <select value={area} onChange={event => setArea(event.target.value)}>
                        <option value="">Todas</option>
                        {areas.map(name => <option key={name}>{name}</option>)}
                    </select>
                </label>
            </div>
            <p className={styles.count} role="status">
                {results.length === 0 ? "Nenhum curso encontrado." : results.length + (results.length === 1 ? " curso encontrado" : " cursos encontrados")}
            </p>
            <div className={styles.results} tabIndex={results.length ? 0 : undefined} role="region" aria-label="Resultados da busca">
                {institutions.map(name => {
                    const group = results.filter(course => course.institution === name);
                    if (!group.length) return null;
                    return (
                        <section className={styles.group} key={name} aria-label={name}>
                            <h3><img src={logos[name]} alt="" loading="lazy" decoding="async" />{name}</h3>
                            <ul>
                                {group.map(course => (
                                    <li key={course.name}><span>{course.name}</span><small>{course.area}</small></li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </dialog>
    );
}
