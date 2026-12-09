import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { LuChevronLeft, LuChevronRight, LuPause, LuPlay } from "react-icons/lu";
import TechnologyBadge from "./TechnologyBadge";
import { technologies } from "./technologies";
import styles from "./SkillsCarousel.module.css";

export default function SkillsCarousel() {
    const [reduced, setReduced] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
    const [paused, setPaused] = useState(false);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [visible, setVisible] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement>(null);
    const plugins = useMemo(() => [AutoScroll({ playOnInit: false, speed: .85, stopOnInteraction: true })], []);
    const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start", active: !reduced }, plugins);

    const bindViewport = useCallback((node: HTMLDivElement | null) => {
        viewportRef.current = node;
        emblaRef(node);
    }, [emblaRef]);

    useEffect(() => {
        const media = matchMedia("(prefers-reduced-motion: reduce)");
        const update = () => setReduced(media.matches);
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        if (typeof IntersectionObserver === "undefined") {
            const frame = requestAnimationFrame(() => setVisible(true));
            return () => cancelAnimationFrame(frame);
        }
        const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
        observer.observe(container);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!embla || reduced) return;
        const auto = embla.plugins()?.autoScroll;
        if (!auto) return;
        const mayPlay = visible && !paused && !hovered && !focused;
        const update = () => mayPlay ? auto.play(450) : auto.stop();
        update();
        embla.on("reInit", update).on("pointerUp", update);
        return () => {
            embla.off("reInit", update).off("pointerUp", update);
            auto.stop();
        };
    }, [embla, reduced, paused, hovered, focused, visible]);

    function scroll(direction: number) {
        if (!reduced && embla) {
            if (direction < 0) embla.scrollPrev();
            else embla.scrollNext();
        } else {
            viewportRef.current?.scrollBy({ left: direction * 155, behavior: reduced ? "instant" : "smooth" });
        }
    }

    return (
        <div className={styles.carousel} ref={containerRef}>
            <div className={styles.trackHead}>
                <h3 className="editorial-note">Ecossistema de tecnologias</h3>
                <div className={styles.controls}>
                    <button className="icon-button" type="button" aria-label="Tecnologia anterior" onClick={() => scroll(-1)}><LuChevronLeft aria-hidden /></button>
                    {!reduced && <button className="icon-button" type="button" aria-label={paused ? "Retomar rolagem automática" : "Pausar rolagem automática"} onClick={() => setPaused(value => !value)}>
                        {paused ? <LuPlay aria-hidden /> : <LuPause aria-hidden />}
                    </button>}
                    <button className="icon-button" type="button" aria-label="Próxima tecnologia" onClick={() => scroll(1)}><LuChevronRight aria-hidden /></button>
                </div>
            </div>
            <div
                className={styles.viewport}
                ref={bindViewport}
                data-enhanced={Boolean(embla) && !reduced}
                role="region"
                aria-label="Carrossel de tecnologias"
                tabIndex={0}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={event => {
                    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                    event.preventDefault();
                    scroll(event.key === "ArrowLeft" ? -1 : 1);
                }}
            >
                <ul className={styles.track}>
                    {technologies.map(technology => (
                        <li key={technology.name}><TechnologyBadge technology={technology} /></li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
