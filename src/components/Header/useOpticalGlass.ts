import { useEffect, type RefObject } from "react";

export const displacementScale = 40;

function createLensTextures(width: number, height: number, radius: number) {
    const lens = document.createElement("canvas");
    const rim = document.createElement("canvas");
    lens.width = rim.width = width;
    lens.height = rim.height = height;
    const lensContext = lens.getContext("2d");
    const rimContext = rim.getContext("2d");
    if (!lensContext || !rimContext) return;

    const displacement = lensContext.createImageData(width, height);
    const highlights = rimContext.createImageData(width, height);
    const bevel = Math.min(17, height * .27);

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            // Signed distance and outward normal of the rounded header.
            const px = x + .5 - width / 2;
            const py = y + .5 - height / 2;
            const qx = Math.abs(px) - (width / 2 - radius);
            const qy = Math.abs(py) - (height / 2 - radius);
            const ox = Math.max(qx, 0);
            const oy = Math.max(qy, 0);
            const length = Math.hypot(ox, oy);
            const depth = radius - length - Math.min(Math.max(qx, qy), 0);
            const nx = Math.sign(px) * (length ? ox / length : Number(qx > qy));
            const ny = Math.sign(py) * (length ? oy / length : Number(qx <= qy));
            const offset = (y * width + x) * 4;
            const shift = depth < 0 ? 0 : 17 * Math.pow(1 - Math.min(1, depth / bevel), 2.15);

            displacement.data[offset] = Math.round(127.5 - 255 * nx * shift / displacementScale);
            displacement.data[offset + 1] = Math.round(127.5 - 255 * ny * shift / displacementScale);
            displacement.data[offset + 2] = 128;
            displacement.data[offset + 3] = 255;

            if (depth < 0) continue;
            const normal = -.6 * nx - .8 * ny;
            const specular = Math.exp(-Math.pow((depth - 1.2) / 1.15, 2));
            const shoulder = Math.exp(-Math.pow((depth - 3.8) / 2.9, 2));
            const alpha = specular * (.06 + .52 * Math.max(0, normal) ** 2 + .27 * Math.max(0, -normal) ** 3)
                + shoulder * (.03 + .06 * Math.max(0, normal));
            highlights.data.fill(255, offset, offset + 3);
            highlights.data[offset + 3] = Math.round(255 * alpha);
        }
    }

    lensContext.putImageData(displacement, 0, 0);
    rimContext.putImageData(highlights, 0, 0);
    return { displacement: lens.toDataURL(), highlight: rim.toDataURL() };
}

export function useOpticalGlass(
    headerRef: RefObject<HTMLElement | null>,
    mapRef: RefObject<SVGFEImageElement | null>,
    filterId: string,
) {
    useEffect(() => {
        const header = headerRef.current;
        const map = mapRef.current;
        const filter = "blur(7px) saturate(145%) url(#" + filterId + ")";
        const chromium = /(?:Chrome|Chromium)\//.test(navigator.userAgent) && !/iP(?:ad|hone|od)/.test(navigator.userAgent);
        if (!header || !map || !chromium || !CSS.supports("backdrop-filter", filter) || typeof ResizeObserver === "undefined") return;

        let frame = 0;
        let lastGeometry = "";
        const observer = new ResizeObserver(queue);

        function queue() {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(bake);
        }

        function bake() {
            if (!header || !map) return;
            const width = header.offsetWidth;
            const height = header.offsetHeight;
            const radius = Math.min(height / 2, parseFloat(getComputedStyle(header).borderTopLeftRadius));
            if (!width || !height) return;
            const geometry = [width, height, radius].join(":");
            if (lastGeometry === geometry) return;

            const textures = createLensTextures(width, height, radius);
            if (!textures) return;
            lastGeometry = geometry;
            map.setAttribute("href", textures.displacement);
            header.style.setProperty("--lens-filter", filter);
            header.style.setProperty("--lens-highlight", 'url("' + textures.highlight + '")');
        }

        observer.observe(header);
        queue();
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            header.style.removeProperty("--lens-filter");
            header.style.removeProperty("--lens-highlight");
            map.removeAttribute("href");
        };
    }, [headerRef, mapRef, filterId]);
}
