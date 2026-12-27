import { useEffect, useRef, useState } from "react";

type Photo = { src: string; alt: string };

// posisi tiap kartu: 0 = paling depan
const positions = [
    "translate-x-0 translate-y-0 rotate-0 scale-100 z-40",
    "translate-x-6 -translate-y-3 rotate-3 scale-95 z-30",
    "translate-x-12 -translate-y-6 rotate-6 scale-90 z-20",
    "translate-x-16 -translate-y-8 rotate-12 scale-[0.85] z-10",
];

export default function StoryCarousel({ photos }: { photos: Photo[] }) {
    const [order, setOrder] = useState(() => photos.map((_, i) => i));
    const [leaving, setLeaving] = useState(false);
    const [paused, setPaused] = useState(false);
    const timeout = useRef<number | undefined>(undefined);

    const next = () => {
        if (leaving) return;
        setLeaving(true); // kartu depan geser ke samping
        timeout.current = window.setTimeout(() => {
            setOrder(([first, ...rest]) => [...rest, first]); // pindah ke belakang
            setLeaving(false);
        }, 350);
    };

    useEffect(() => () => window.clearTimeout(timeout.current), []);

    useEffect(() => {
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (paused || reduced) return;
        const id = window.setTimeout(next, 3000);
        return () => window.clearTimeout(id);
    }, [order, paused]);

    return (
        <button
            type="button"
            onClick={next}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-label="Lihat foto berikutnya"
            className="relative mx-auto block h-96 w-64 cursor-pointer rounded-3xl sm:h-[28rem] sm:w-80"
        >
            {photos.map((photo, i) => {
                const pos = order.indexOf(i);
                const out = leaving && pos === 0;

                return (
                    <img
                        key={i}
                        src={photo.src}
                        alt={photo.alt}
                        className={`absolute inset-0 h-full w-full rounded-3xl border-4 border-white object-cover shadow-xl transition-all duration-300 ease-out motion-reduce:transition-none ${
                            out
                                ? "z-50 -translate-x-3/4 -rotate-12"
                                : positions[Math.min(pos, positions.length - 1)]
                        }`}
                    />
                );
            })}
        </button>
    );
}
