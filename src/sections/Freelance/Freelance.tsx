import ActionLink from "@/components/ActionLink/ActionLink";
import SectionBackground from "@/components/SectionBackground/SectionBackground";
import styles from "./Freelance.module.css";

const services = [
    ["Landing pages", "Páginas focadas na apresentação e conversão de produtos e serviços."],
    ["Sites institucionais", "Presença digital para empresas e profissionais."],
    ["Portfólios", "Apresentação profissional, trajetória e divulgação de projetos."],
    ["Sistemas sob medida", "Aplicações, integrações e soluções personalizadas."],
    ["IA e automação", "Desenvolvimento de agentes inteligentes e automação de processos."],
];

const steps = [
    ["Conversa", "Entendimento do negócio, das necessidades e dos objetivos."],
    ["Proposta", "Definição de escopo, prazo e investimento antes de iniciar o desenvolvimento."],
    ["Design e desenvolvimento", "Construção da solução com acompanhamento e alinhamento durante as etapas."],
    ["Publicação", "Entrega, publicação, configuração e ajustes finais."],
];

const quoteUrl = "https://wa.me/5513997209208?text=Ol%C3%A1%2C%20Gabriel.%20Quero%20falar%20sobre%20um%20projeto.";

export default function Freelance() {
    return (
        <SectionBackground id="freelance" className={styles.freelance}>
            <div className={styles.editorial}>
                <div className={styles.intro} data-section-intro>
                    <h2 className="eyebrow">02 / Freelance</h2>
                    <h3 className={styles.headline} data-heading-line>Seu negócio.<br />Uma solução digital<em>.</em></h3>
                    <p className={styles.description}>Além da minha atuação profissional como desenvolvedor de software, desenvolvo sites, sistemas e soluções digitais sob medida para empresas e profissionais, desde o entendimento da necessidade até a publicação.</p>
                </div>
                <div className={styles.services}>
                    <h3>Serviços oferecidos</h3>
                    <dl data-reveal-sequence>
                        {services.map(([name, description]) => (
                            <div key={name}>
                                <dt>{name}</dt>
                                <dd>{description}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
            <div className={styles.process}>
                <h3>Etapas de contratação</h3>
                <ol className={styles.steps} data-reveal-sequence>
                    {steps.map(([name, description], index) => (
                        <li key={name}>
                            <span className={styles.stepNumber} aria-hidden>0{index + 1}</span>
                            <div><h4>{name}</h4><p>{description}</p></div>
                        </li>
                    ))}
                </ol>
                <div className={styles.quote}>
                    <ActionLink iconStyle="circle" href={quoteUrl} target="_blank" rel="noopener noreferrer">Pedir orçamento no WhatsApp</ActionLink>
                    <p>Orçamento sem compromisso</p>
                </div>
            </div>
        </SectionBackground>
    );
}
