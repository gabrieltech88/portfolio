import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { IoCloseSharp, IoMenuSharp } from "react-icons/io5";
import brandLogo from "@/assets/gLogoDark-small.png?no-inline";
import { displacementScale, useOpticalGlass } from "./useOpticalGlass";
import styles from "./Header.module.css";

const sections = [
    { id: "hero", label: "Sobre" },
    { id: "freelance", label: "Freelance" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projetos" },
    { id: "experiencia", label: "Experiência" },
    { id: "background", label: "Formação" },
    { id: "contact", label: "Contato" },
];

export default function Header() {
    const [active, setActive] = useState("hero");
    const [compact, setCompact] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const navRef = useRef<HTMLElement>(null);
    const indicatorRef = useRef<HTMLSpanElement>(null);
    const menuRef = useRef<HTMLButtonElement>(null);
    const mapRef = useRef<SVGFEImageElement>(null);
    const navId = useId();
    const filterId = "navigation-lens-" + useId().replace(/[^a-z0-9_-]/gi, "");
    useOpticalGlass(headerRef, mapRef, filterId);

    useEffect(() => {
        const targets = sections.map(({ id }) => document.getElementById(id)).reverse();
        let frame = 0;

        function update() {
            frame = 0;
            setCompact(window.scrollY > 70);
            const activationLine = Math.max(110, window.innerHeight * .29);
            const last = targets.find(section => section && section.getBoundingClientRect().top <= activationLine);
            const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2;
            setActive(atEnd ? "contact" : last?.id ?? "hero");
        }

        function schedule() {
            if (!frame) frame = requestAnimationFrame(update);
        }

        update();
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, []);

    useLayoutEffect(() => {
        const nav = navRef.current;
        const indicator = indicatorRef.current;
        const link = nav?.querySelector<HTMLAnchorElement>('[aria-current="location"]');
        if (!nav || !indicator || !link) return;

        const position = () => {
            if (!link.offsetWidth) return;
            indicator.style.width = link.offsetWidth + "px";
            indicator.style.transform = "translateX(" + link.offsetLeft + "px)";
        };
        position();
        const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
        observer?.observe(nav);
        observer?.observe(link);
        return () => observer?.disconnect();
    }, [active, menuOpen]);

    useEffect(() => {
        if (!menuOpen) return;
        const desktop = matchMedia("(min-width: 900px)");
        const close = () => setMenuOpen(false);
        const outside = (event: PointerEvent) => {
            if (event.target instanceof Node && !headerRef.current?.contains(event.target)) close();
        };
        const escape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                close();
                menuRef.current?.focus();
            }
        };
        desktop.addEventListener("change", close);
        document.addEventListener("pointerdown", outside);
        document.addEventListener("keydown", escape);
        return () => {
            desktop.removeEventListener("change", close);
            document.removeEventListener("pointerdown", outside);
            document.removeEventListener("keydown", escape);
        };
    }, [menuOpen]);

    function select(id: string) {
        if (menuOpen) document.getElementById(id)?.focus({ preventScroll: true });
        setActive(id);
        setMenuOpen(false);
    }

    return (
        <>
            <svg className={styles.filter} width="0" height="0" aria-hidden>
                <defs>
                    <filter id={filterId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
                        <feImage ref={mapRef} width="100%" height="100%" preserveAspectRatio="none" result="lens" />
                        <feDisplacementMap in="SourceGraphic" in2="lens" scale={displacementScale} xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
            </svg>
            <header ref={headerRef} className={styles.header} data-compact={compact} data-intro="header">
                <a className={styles.brand} href="#hero" onClick={() => select("hero")}>
                    <img src={brandLogo} alt="" width="46" height="40" />
                    <span><strong>Gabriel Ramos</strong><small>Software Developer</small></span>
                </a>
                <div className={styles.actions}>
                    <a className="icon-button" aria-label="LinkedIn de Gabriel Ramos" href="https://www.linkedin.com/in/gabriel-ramos-a4524526a" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden /></a>
                </div>
                <button ref={menuRef} type="button" className={"icon-button " + styles.menuButton} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} aria-controls={navId} onClick={() => setMenuOpen(open => !open)}>
                    {menuOpen ? <IoCloseSharp aria-hidden /> : <IoMenuSharp aria-hidden />}
                </button>
                <nav ref={navRef} id={navId} className={styles.nav} data-open={menuOpen} aria-label="Navegação principal">
                    <span className={styles.indicator} ref={indicatorRef} aria-hidden />
                    {sections.map(({ id, label }) => (
                        <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined} onClick={() => select(id)}>{label}</a>
                    ))}
                    <div className={styles.mobileSocials}>
                        <a href="https://github.com/gabrieltech88" target="_blank" rel="noreferrer"><FaGithub aria-hidden /> GitHub</a>
                        <a href="https://www.linkedin.com/in/gabriel-ramos-a4524526a" target="_blank" rel="noreferrer"><FaLinkedin aria-hidden /> LinkedIn</a>
                    </div>
                </nav>
            </header>
        </>
    );
}
