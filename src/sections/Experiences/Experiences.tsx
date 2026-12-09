import SectionBackground from "@/components/SectionBackground/SectionBackground";
import HeaderSection from "@/components/HeaderSection/HeaderSection";
import Experience from "@/components/Experience/Experience";
import styles from "./Experiences.module.css";

const experiences = [
    {
        role: "Engenheiro de Software",
        date: "Nov/2026 (aprox.) – Atual",
        description: "Desenvolvimento de aplicações internas, definição de arquitetura, modelagem de dados, integrações e automação de processos, incluindo soluções com inteligência artificial.",
        skills: ["C#", ".NET", "React", "APIs", "Arquitetura", "IA"],
        current: true,
    },
    {
        role: "Analista de Infraestrutura Pleno",
        date: "Dez/2023 – Nov/2026 (aprox.)",
        description: "Planejamento, implementação e manutenção de infraestrutura de redes, monitoramento de serviços e melhorias para otimizar as operações de telecomunicações.",
        skills: ["FTTH", "OLT Huawei", "MikroTik", "TCP/IP", "Roteamento", "IPv4/IPv6"],
    },
];

const milestones = [
    { title: "Backend Development", subtitle: "Fundamentos, APIs e regras de negócio.", color: "#FFD0AD" },
    { title: "Full Stack Development", subtitle: "Desenvolvimento de aplicações completas.", color: "#FFB17A" },
    { title: "Infraestrutura & Telecom", subtitle: "Redes, infraestrutura e operações.", color: "#FF9345" },
    { title: "Software Engineering", subtitle: "Atuação profissional atual.", phase: "current", color: "var(--accent)" },
    { title: "AI Engineering", subtitle: "Em aprofundamento.", phase: "learning", color: "#D4D4D4" },
];

export default function Experiences() {
    return (
        <SectionBackground id="experiencia" className={styles.experiences}>
            <HeaderSection index="05 / Trajetória profissional" title="Da rede ao" secondLine="software" subtitle="Uma evolução construída através da tecnologia, da infraestrutura à engenharia de software." />
            <div className={styles.career}>
                <aside className={styles.panel} aria-labelledby="career-title" data-reveal>
                    <span className="eyebrow">Career Evolution</span>
                    <h3 id="career-title"><span className={styles.number}>3<em>+</em></span> Anos em tecnologia</h3>
                    <p className={styles.panelCopy}>Uma trajetória multidisciplinar, conectando software, infraestrutura e inteligência artificial.</p>
                    <ol className={styles.milestones} data-career-milestones>
                        {milestones.map(({ title, subtitle, phase }) => (
                            <li key={title} data-phase={phase} aria-current={phase === "current" ? "step" : undefined}>
                                <span className={styles.marker} aria-hidden />
                                <span><strong>{title}</strong><small>{subtitle}</small></span>
                            </li>
                        ))}
                    </ol>
                    <div className={styles.track} aria-hidden data-career-track>
                        {milestones.map(({ title, color }) => <i key={title} style={{ backgroundColor: color }} />)}
                    </div>
                    <small className={styles.caption}>Evolução técnica e profissional</small>
                </aside>
                <div className={styles.timeline}>
                    <ol>
                        {experiences.map((entry, index) => (
                            <li key={entry.role} className={styles.item} data-current={entry.current}>
                                {index === 0 && <div className={styles.line} aria-hidden data-timeline-line />}
                                <Experience company="Rapid Fibra" {...entry} />
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </SectionBackground>
    );
}
