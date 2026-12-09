import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import styles from "./AgentFlow.module.css";

const connections = {
    request: "M180 45V104",
    model: "M126 117H115V78H105",
    context: "M126 134H115V173H105",
    tools: "M234 125H261",
    data: "M306 104V83",
    actions: "M306 146V171",
    response: "M180 146V200",
};

const nodes = [
    { id: "request", x: 105, y: 14, width: 150, height: 31, label: "Solicitação do usuário" },
    { id: "model", x: 11, y: 57, width: 94, height: 42, label: "LLM", detail: "Interpretação" },
    { id: "context", x: 11, y: 152, width: 94, height: 42, label: "Contexto", detail: "Gerenciamento" },
    { id: "agent", x: 126, y: 104, width: 108, height: 42, label: "IA.N", detail: "Agente de IA" },
    { id: "tools", x: 261, y: 104, width: 90, height: 42, label: "Ferramentas", detail: "Tool Calling" },
    { id: "data", x: 261, y: 41, width: 90, height: 42, label: "Dados", detail: "Ler e persistir" },
    { id: "actions", x: 261, y: 171, width: 90, height: 42, label: "Ações", detail: "Execução" },
    { id: "response", x: 105, y: 200, width: 150, height: 31, label: "Geração da resposta" },
];

export default function AgentFlow() {
    const diagramRef = useRef<SVGSVGElement>(null);

    useGSAP(() => {
        const diagram = diagramRef.current;
        if (!diagram || typeof IntersectionObserver === "undefined") return;

        const media = gsap.matchMedia(diagram);
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const timeline = gsap.timeline({ paused: true });

            const pulse = (connection: keyof typeof connections, time: number, reverse = false) => {
                const target = diagram.querySelector(`[data-pulse="${connection}"]`);
                timeline.set(target, { opacity: 1, attr: { "stroke-dashoffset": reverse ? -100 : 13 } }, time);
                timeline.to(target, { attr: { "stroke-dashoffset": reverse ? 13 : -100 }, duration: .46, ease: "none" }, time);
                timeline.set(target, { opacity: 0 }, time + .46);
            };

            const highlight = (node: string, time: number, duration?: number) => {
                const target = diagram.querySelector(`[data-node="${node}"]`);
                timeline.to(target, { "--node-active": 1, duration: .16 }, time);
                if (duration !== undefined) {
                    timeline.to(target, { "--node-active": 0, duration: .28 }, time + duration);
                }
            };

            highlight("request", 0, .44);
            pulse("request", .16);
            highlight("agent", .54, 3.45);
            pulse("model", .76);
            pulse("context", .94);
            highlight("model", 1.14, .54);
            highlight("context", 1.32, .51);
            pulse("model", 1.41, true);
            pulse("context", 1.55, true);
            pulse("tools", 2.04);
            highlight("tools", 2.4, 1.33);
            pulse("data", 2.53);
            pulse("actions", 2.68);
            highlight("data", 2.91, .55);
            highlight("actions", 3.06, .55);
            pulse("data", 3.13, true);
            pulse("actions", 3.25, true);
            pulse("tools", 3.74, true);
            pulse("response", 4.22);
            highlight("response", 4.62);

            let inView = false;
            const syncPlayback = () => timeline.paused(!inView || document.hidden);
            const observer = new IntersectionObserver(([entry]) => {
                inView = entry.intersectionRatio >= .65;
                if (!entry.isIntersecting) timeline.pause(0);
                syncPlayback();
            }, { threshold: [0, .65] });

            observer.observe(diagram);
            document.addEventListener("visibilitychange", syncPlayback);
            return () => {
                observer.disconnect();
                document.removeEventListener("visibilitychange", syncPlayback);
            };
        });

        return () => media.revert();
    }, { scope: diagramRef });

    return (
        <div className={styles.surface}>
            <svg
                ref={diagramRef}
                className={styles.diagram}
                viewBox="0 0 360 246"
                role="img"
                aria-label="Diagrama conceitual. A solicitação chega ao agente IA.N, que usa o LLM e o contexto para interpretá-la. O agente seleciona ferramentas para consultar ou persistir dados e executar ações conforme necessário. Depois reúne os resultados e gera a resposta."
            >
                <g aria-hidden="true">
                    {Object.entries(connections).map(([name, path]) => (
                        <g key={name}>
                            <path className={styles.connection} d={path} />
                            <path className={styles.pulse} d={path} pathLength="100" data-pulse={name} />
                        </g>
                    ))}
                    {nodes.map(({ id, x, y, width, height, label, detail }) => (
                        <g key={id} className={styles.node} data-node={id}>
                            <rect x={x} y={y} width={width} height={height} rx="7" />
                            <text x={x + width / 2} y={y + (detail ? 17 : 20)}>{label}</text>
                            {detail && <text className={styles.detail} x={x + width / 2} y={y + 32}>{detail}</text>}
                        </g>
                    ))}
                </g>
            </svg>
        </div>
    );
}
