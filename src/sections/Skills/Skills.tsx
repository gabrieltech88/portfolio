import { LuBot, LuCloud, LuDatabase, LuLayers3, LuListChecks, LuPanelsTopLeft, LuServer } from "react-icons/lu";
import SectionBackground from "@/components/SectionBackground/SectionBackground";
import HeaderSection from "@/components/HeaderSection/HeaderSection";
import SkillsCarousel from "@/components/SkillsCarousel/SkillsCarousel";
import TechnologyBadge from "@/components/SkillsCarousel/TechnologyBadge";
import { coreStack } from "@/components/SkillsCarousel/technologies";
import styles from "./Skills.module.css";

const areas = [
    {
        title: "Backend Engineering",
        description: "Desenvolvimento de APIs, regras de negócio, autenticação e integração entre sistemas.",
        tags: ["C#", ".NET", "ASP.NET Core", "Node.js", "Express", "OAuth", "JWT", "AutoMapper", "Reflection"],
        icon: LuServer,
    },
    {
        title: "Frontend Development",
        description: "Construção de interfaces responsivas e aplicações web integradas a serviços backend.",
        tags: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Figma"],
        icon: LuPanelsTopLeft,
    },
    {
        title: "AI Engineering",
        description: "Desenvolvimento de agentes inteligentes, integração de modelos de linguagem e automação de processos, com aprofundamento contínuo em engenharia de IA.",
        tags: ["Microsoft Foundry", "Python", "Microsoft Agent Framework", "LLMs & AI Agents", "Tool Calling", "Context Management", "Prompt Engineering"],
        icon: LuBot,
    },
    {
        title: "Arquitetura de Software",
        description: "Organização de aplicações com foco em manutenção, separação de responsabilidades, evolução e qualidade de código.",
        tags: ["Clean Architecture", "DDD", "CQRS", "Microsserviços"],
        icon: LuLayers3,
    },
    {
        title: "Dados e Persistência",
        description: "Modelagem de dados, persistência de informações e estratégias de cache.",
        tags: ["MySQL", "Entity Framework Core", "Redis", "MongoDB", "Sequelize"],
        icon: LuDatabase,
    },
    {
        title: "Cloud & Infraestrutura",
        description: "Containerização, publicação de aplicações, infraestrutura tecnológica e integração com redes de computadores.",
        tags: ["Microsoft Azure", "Docker", "Git", "Linux", "Nginx", "HTTP", "FTTH", "TCP/IP", "Roteamento", "OLT Huawei", "MikroTik"],
        icon: LuCloud,
    },
    {
        title: "Software Quality",
        description: "Testes automatizados e validação do comportamento das aplicações, buscando confiabilidade e facilidade de manutenção.",
        tags: ["xUnit", "Moq", "Bogus", "Jest", "Selenium", "Playwright", "Postman"],
        icon: LuListChecks,
    },
];

export default function Skills() {
    return (
        <SectionBackground id="skills" className={styles.skills}>
            <div className={styles.ambient} aria-hidden data-ambient="skills" />
            <HeaderSection index="03 / Tecnologias e habilidades" title="Engenharia em" secondLine="cada camada" subtitle="Minha stack principal e o ecossistema de tecnologias que utilizo para construir soluções." />
            <div className={styles.signaturePanel}>
                <div className={styles.signatureHead}>
                    <h3>Core Stack</h3>
                    <span className="editorial-note" aria-hidden>06 / Principais tecnologias</span>
                </div>
                <ul className={styles.core} data-stack>
                    {coreStack.map(technology => <li key={technology.name}><TechnologyBadge technology={technology} featured /></li>)}
                </ul>
            </div>
            <SkillsCarousel />
            <section className={styles.practice} aria-labelledby="practice-title">
                <h3 id="practice-title">Áreas de atuação</h3>
                <ul className={styles.areas}>
                    {areas.map(({ title, description, tags, icon: Icon }) => (
                        <li key={title} className={styles.area} data-reveal>
                            <Icon className={styles.areaIcon} aria-hidden />
                            <div>
                                <h4>{title}</h4>
                                <p>{description}</p>
                                <ul className="tags" aria-label={"Competências em " + title}>
                                    {tags.map(tag => <li key={tag}>{tag}</li>)}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>
        </SectionBackground>
    );
}
