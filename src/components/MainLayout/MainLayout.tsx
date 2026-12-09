import { useRef } from "react";
import { Outlet } from "react-router";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const clearMotion = "transform,opacity";

export default function MainLayout() {
    const scope = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
            const select = gsap.utils.selector(scope);
            const intro = gsap.timeline({ defaults: { ease: "power3.out", clearProps: clearMotion } });
            intro
                .from('[data-intro="header"]', { y: -8, opacity: 0, duration: .35 }, 0)
                .from('[data-intro="label"]', { y: 7, opacity: 0, duration: .36 }, .13)
                .from('[data-intro="name"]', { yPercent: 104, duration: .66, stagger: .085 }, .21)
                .from('[data-intro="photo"]', {
                    y: 15, scale: 1.025, opacity: .65, clipPath: "inset(8% 0 0 0 round 14px)",
                    duration: .86, clearProps: "clipPath,transform,opacity",
                }, .36)
                .from('[data-intro="copy"]', { y: 13, opacity: 0, duration: .62 }, .64)
                .from('[data-intro="action"] > a', { y: 9, opacity: 0, duration: .46, stagger: .08 }, .88)
                .from('[data-intro="balloon"]', { y: 10, opacity: 0, duration: .57 }, 1.1);

            select("[data-section-intro]").forEach(element => {
                const lines = element.querySelectorAll("[data-heading-line]");
                const copy = element.querySelector("p:not(.eyebrow)");
                const actions = element.querySelector("[data-section-actions]");
                const heading = gsap.timeline({
                    defaults: { ease: "power3.out", clearProps: clearMotion },
                    scrollTrigger: { trigger: element, start: "top 94%", once: true },
                });
                heading.from(lines, { y: 22, opacity: .72, duration: .68, stagger: .08 });
                if (copy) heading.from(copy, { y: 9, opacity: .72, duration: .5 }, .22);
                if (actions) heading.from(actions.children, { y: 8, opacity: .76, duration: .45, stagger: .07 }, .39);
            });

            select("[data-reveal]").forEach(element => {
                gsap.from(element, {
                    y: 14, opacity: .72, duration: .65, ease: "power2.out", clearProps: clearMotion,
                    scrollTrigger: { trigger: element, start: "top 93%", once: true },
                });
            });
            select("[data-reveal-sequence]").forEach(group => {
                Array.from(group.children).forEach((element, index) => {
                    gsap.from(element, {
                        y: 8, opacity: .74, duration: .42, delay: Math.min(index * .045, .14), ease: "power2.out", clearProps: clearMotion,
                        scrollTrigger: { trigger: element, start: "top 92%", once: true },
                    });
                });
            });

            select("[data-stack]").forEach(element => {
                gsap.from(element.children, {
                    y: 9, opacity: .7, duration: .45, stagger: .065, clearProps: clearMotion,
                    scrollTrigger: { trigger: element, start: "top 94%", once: true },
                });
            });

            select("[data-career-milestones]").forEach(element => {
                const evolution = gsap.timeline({
                    defaults: { ease: "none" },
                    scrollTrigger: { trigger: element, start: "top 88%", end: "bottom 71%", scrub: .24 },
                });
                Array.from(element.children).forEach((step, index, steps) => {
                    evolution.from(step.children, { y: 5, opacity: .6, duration: .55 }, index);
                    if (index < steps.length - 1) {
                        evolution.from(step, { "--career-line-scale": 0, duration: .7 }, index + .3);
                    }
                });
            });

            select("[data-career-track]").forEach(element => {
                gsap.from(element.children, {
                    scaleX: 0, duration: .45, stagger: .12, ease: "power2.out", clearProps: "transform",
                    scrollTrigger: { trigger: element, start: "top 92%", once: true },
                });
            });

            select("[data-timeline-line]").forEach(element => {
                gsap.from(element, {
                    scaleY: 0, ease: "none",
                    scrollTrigger: { trigger: element.parentElement, start: "top 75%", end: "bottom 75%", scrub: .24 },
                });
            });

            gsap.to('[data-ambient="hero"]', {
                y: 48, ease: "none",
                scrollTrigger: { trigger: "#hero", start: "top top", end: "+=650", scrub: .68 },
            });
            gsap.from('[data-ambient="skills"]', {
                opacity: .76, ease: "none",
                scrollTrigger: { trigger: "#skills", start: "top bottom", end: "top 16%", scrub: .65 },
            });
            gsap.fromTo('[data-ambient="contact"]', { xPercent: -1.6, scale: 1.015 }, {
                xPercent: 1.6, scale: 1.045, ease: "none",
                scrollTrigger: { trigger: "#contact", start: "top bottom", end: "bottom bottom", scrub: .75, endTrigger: "footer" },
            });
        }, scope);
        return () => media.revert();
    }, { scope });

    return (
        <div ref={scope}>
            <Header />
            <Outlet />
            <Footer />
        </div>
    );
}
