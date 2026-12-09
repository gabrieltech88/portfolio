import { useRef } from "react";
import { LuArrowUpRight, LuDownload } from "react-icons/lu";
import ActionLink from "@/components/ActionLink/ActionLink";
import SectionBackground from "@/components/SectionBackground/SectionBackground";
import HeaderSection from "@/components/HeaderSection/HeaderSection";
import Degree from "@/components/Degree/Degree";
import Language from "@/components/Language/Language";
import Course from "@/components/Course/Course";
import CoursesModal from "@/components/CoursesModal/CoursesModal";
import microsoft from "@/assets/microsoft-trimmed-small.png?no-inline";
import descomplica from "@/assets/descomplica-trimmed-small.png?no-inline";
import esamc from "@/assets/esamc-light.png";
import fortec from "@/assets/fortec-praia-grande-light.png";
import styles from "./Backgrounds.module.css";

const highlights = [
    "Tópicos avançados em .NET",
    "Arquitetura de Microsserviços e RabbitMQ com .NET",
    "Explore React com JavaScript e TypeScript",
    "Testes em .NET",
];

interface Certification {
    code: string;
    title: string;
    description: string;
    material?: string;
}

const certifications: Certification[] = [
    {
        code: "AZ-900",
        title: "Microsoft Azure Fundamentals",
        description: "Fundamentos de computação em nuvem, serviços Azure, segurança e governança.",
    },
    {
        code: "AI-103",
        title: "Engenharia de IA no Azure",
        description: "Engenharia de IA, modelos generativos, agentes e Microsoft Foundry.",
    },
];

export default function Backgrounds() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    return (
        <SectionBackground id="background">
            <HeaderSection index="06 / Formação" title="Aprendizado" secondLine="contínuo" subtitle="Formação acadêmica, idiomas e especialização técnica." />
            <div className={styles.education}>
                <div className={styles.degrees}>
                    <div className={styles.minorHead}>
                        <h3>Formação acadêmica</h3>
                        <span className="editorial-note" aria-hidden>03 / Instituições</span>
                    </div>
                    <Degree course="Engenharia de Software" institution="Descomplica Faculdade Digital" period="2026 – 2028" logo={descomplica} inProgress />
                    <Degree course="Engenharia da Computação" institution="ESAMC Santos" period="2025" logo={esamc} details="1 ano cursado" />
                    <Degree course="Técnico em Mecatrônica" institution="Fortec" period="2021" logo={fortec} details="1 ano cursado" />
                </div>
                <aside className={styles.languages} aria-labelledby="languages-title" data-reveal>
                    <div className={styles.minorHead}>
                        <h3 id="languages-title">Idiomas</h3>
                        <span className="editorial-note" aria-hidden>02 / Idiomas</span>
                    </div>
                    <Language isoCode="BR" country="Português" fluency="Nativo" />
                    <Language isoCode="US" country="Inglês" fluency="Intermediário" />
                </aside>
            </div>
            <div className={styles.block}>
                <div className={styles.minorHead} data-reveal>
                    <div>
                        <h3>Certificações em preparação</h3>
                        <p>Aprofundando conhecimentos em computação em nuvem e engenharia de inteligência artificial.</p>
                    </div>
                    <span className="editorial-note" aria-hidden>02 / Trilhas</span>
                </div>
                <div className={styles.certifications}>
                    {certifications.map(certification => (
                        <article key={certification.code} className={styles.certification} data-reveal>
                            <div className={styles.certHeader}>
                                <span className={styles.microsoftMark}><img src={microsoft} alt="Microsoft" loading="lazy" /></span>
                                <div><h4>{certification.code}</h4><p>{certification.title}</p></div>
                            </div>
                            <span className="status">Em preparação</span>
                            <p className={styles.certDescription}>{certification.description}</p>
                            <div className={styles.material}>
                                <span>Material de estudos</span>
                                {certification.material
                                    ? <ActionLink variant="ghost" href={certification.material} download icon={<LuDownload aria-hidden />}>Baixar material</ActionLink>
                                    : <span className={styles.materialStatus}>Em breve</span>}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
            <div className={styles.block}>
                <div className={styles.minorHead}>
                    <div>
                        <h3>Formação complementar</h3>
                        <p>Cursos e especializações que complementam minha formação técnica.</p>
                    </div>
                    <button ref={triggerRef} type="button" className={styles.library} onClick={() => dialogRef.current?.showModal()}>
                        Ver todos os cursos <LuArrowUpRight aria-hidden />
                    </button>
                </div>
                <div className={styles.courses}>
                    {highlights.map((name, index) => <Course name={name} key={name} institution="Alura" number={String(index + 1).padStart(2, "0")} />)}
                </div>
            </div>
            <CoursesModal dialogRef={dialogRef} onClose={() => triggerRef.current?.focus({ preventScroll: true })} />
        </SectionBackground>
    );
}
