import { useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HeaderSection from "@/components/HeaderSection/HeaderSection";
import Project from "@/components/Project/Project";
import AgentFlow from "./AgentFlow";
import rapidWikiImage from "@/assets/rapidWiki-portfolio.png";
import rLabImage from "@/assets/rLab-portfolio.png";
import styles from "./Projects.module.css";

const projects = [
    {
        category: "Knowledge Management System",
        title: "RapidWiki",
        description: "A dispersão de procedimentos e documentos internos dificultava o acesso ao conhecimento das equipes. O RapidWiki centraliza esse conteúdo, organizando documentos por departamento, com edição e controle de acesso.",
        highlights: ["Centralização e pesquisa de procedimentos internos", "Organização de documentos por departamento", "Edição de conteúdo e controle de acesso"],
        stack: ["C#", ".NET 10", "React", "TypeScript", "MySQL", "Tiptap"],
        image: { src: rapidWikiImage, alt: "Interface da RapidWiki com menu lateral e pesquisa de procedimentos", width: 1363, height: 596 },
    },
    {
        category: "Network Automation Lab",
        title: "RLab",
        description: "A configuração manual de ONUs exige tempo e repetição. O RLab automatiza a configuração e os testes com .NET, Playwright e MikroTik. O isolamento por VRF e NAT permite acessar ONUs com o mesmo endereço de gerenciamento e acompanhar as operações em tempo real.",
        highlights: ["Automação da configuração e dos testes de ONUs", "Isolamento de rede por VRF e NAT", "Acompanhamento das operações em tempo real"],
        stack: ["C#", ".NET 10", "SignalR", "Playwright", "React", "TypeScript", "MikroTik"],
        image: { src: rLabImage, alt: "Interface do RLab com painel de configuração de ONUs e console de automação", width: 1362, height: 632 },
    },
    {
        category: "Intelligent AI Agent",
        title: "IA.N",
        description: "A gestão de equipes exige consultas frequentes à agenda e ao histórico operacional. O IA.N é um agente em evolução para interpretar solicitações em linguagem natural, selecionar ferramentas e consultar dados para auxiliar a execução de tarefas.",
        highlights: ["Interpretação de solicitações em linguagem natural", "Seleção de ferramentas e consulta a dados operacionais", "Apoio à execução de tarefas"],
        stack: ["C#", ".NET 10", "Gemini", "LLMs", "Tool Calling", "Telegram"],
        visual: <AgentFlow />,
    },
];

const pinTop = 86;
const lastChapter = projects.length - 1;
const chapterPause = .46;
const chapterNumber = (index: number) => String(index + 1).padStart(2, "0");

export default function Projects() {
    const sectionRef = useRef<HTMLElement>(null);
    const pinRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const controlsRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<ScrollTrigger | null>(null);
    const [chapter, setChapter] = useState(0);

    useGSAP(() => {
        const pin = pinRef.current;
        const track = trackRef.current;
        const controls = controlsRef.current;
        if (!pin || !track || !controls) return;

        const media = gsap.matchMedia();
        media.add("(min-width: 960px) and (min-height: 620px) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
            let animation: gsap.Context | undefined;
            let frame = 0;
            let disposed = false;
            let previousHeight = 0;

            const reset = () => {
                triggerRef.current = null;
                animation?.revert();
                animation = undefined;
                delete pin.dataset.pinned;
            };

            const measure = () => {
                frame = 0;
                pin.dataset.pinned = "true";
                const padding = getComputedStyle(pin);
                const requiredHeight = track.offsetHeight + controls.offsetHeight
                    + parseFloat(padding.paddingTop) + parseFloat(padding.paddingBottom);
                if (requiredHeight > window.innerHeight - pinTop) {
                    const wasPinned = Boolean(animation);
                    reset();
                    if (wasPinned) ScrollTrigger.refresh(true);
                    return;
                }

                if (!animation) {
                    animation = gsap.context(() => {
                        let visibleChapter = -1;
                        const timeline = gsap.timeline({
                            defaults: { ease: "none" },
                            onUpdate(this: gsap.core.Timeline) {
                                const nextChapter = Math.round(this.time());
                                if (nextChapter !== visibleChapter) {
                                    visibleChapter = nextChapter;
                                    setChapter(nextChapter);
                                }
                            },
                            scrollTrigger: {
                                trigger: pin,
                                pin: true,
                                start: "top " + pinTop + "px",
                                end: () => "+=" + lastChapter * Math.min(660, window.innerHeight * .84),
                                scrub: .22,
                                anticipatePin: 1,
                                refreshPriority: 1,
                                invalidateOnRefresh: true,
                            },
                        });

                        // Leave a short reading interval at each chapter before moving the track.
                        for (let index = 1; index <= lastChapter; index++) {
                            const slide = track.children[index] as HTMLElement;
                            timeline.to(track, { x: () => -slide.offsetLeft, duration: 1 - chapterPause }, index - 1 + chapterPause / 2);
                        }
                        timeline.to({}, { duration: chapterPause / 2 }, lastChapter - chapterPause / 2);
                        triggerRef.current = timeline.scrollTrigger ?? null;
                    });
                    setChapter(Math.round((triggerRef.current?.progress ?? 0) * lastChapter));
                    ScrollTrigger.refresh(true);
                } else if (requiredHeight !== previousHeight) {
                    ScrollTrigger.refresh(true);
                }
                previousHeight = requiredHeight;
            };

            function schedule() {
                if (!disposed && !frame) frame = requestAnimationFrame(measure);
            }

            measure();
            const observer = new ResizeObserver(schedule);
            observer.observe(track);
            observer.observe(controls);
            window.addEventListener("resize", schedule);
            void document.fonts.ready.then(schedule);

            return () => {
                disposed = true;
                cancelAnimationFrame(frame);
                observer.disconnect();
                window.removeEventListener("resize", schedule);
                reset();
            };
        });

        return () => media.revert();
    }, { scope: sectionRef });

    function goToChapter(direction: -1 | 1) {
        const trigger = triggerRef.current;
        if (!trigger) return;
        const target = chapter + direction;
        if (target < 0 || target > lastChapter) return;

        const top = trigger.start + (trigger.end - trigger.start) * target / lastChapter;
        window.scrollTo({ top, behavior: "smooth" });
    }

    return (
        <section id="projects" ref={sectionRef} className={styles.projects} tabIndex={-1} aria-label="Projetos">
            <div className={styles.intro}>
                <HeaderSection index="04 / Selected Work" title="Projetos" subtitle="Problemas reais, decisões de engenharia e soluções construídas." />
            </div>
            <div ref={pinRef} className={styles.pin}>
                <div ref={controlsRef} className={styles.controls} role="group" aria-label="Navegação dos projetos">
                    <span className={styles.counter} aria-live="polite" aria-atomic="true">
                        {chapterNumber(chapter)} / {chapterNumber(lastChapter)}
                    </span>
                    <span className={styles.segments} aria-hidden>
                        {projects.map(({ title }, index) => <i key={title} data-reached={index <= chapter} />)}
                    </span>
                    <div className={styles.arrows}>
                        <button type="button" className="icon-button" aria-label="Projeto anterior" aria-disabled={chapter === 0} onClick={() => goToChapter(-1)}><LuArrowLeft aria-hidden /></button>
                        <button type="button" className="icon-button" aria-label="Próximo projeto" aria-disabled={chapter === lastChapter} onClick={() => goToChapter(1)}><LuArrowRight aria-hidden /></button>
                    </div>
                </div>
                <div className={styles.viewport}>
                    <div ref={trackRef} className={styles.track}>
                        {projects.map((project, index) => (
                            <Project key={project.title} {...project} number={chapterNumber(index)} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
