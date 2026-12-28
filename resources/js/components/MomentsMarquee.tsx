type Photo = { id: number; image_url: string; alt: string | null };

const css = `
@keyframes moments-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.moments-track { animation: moments-scroll linear infinite; }
.moments-row:hover .moments-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
    .moments-track { animation: none; }
    .moments-row { overflow-x: auto; }
}
`;

// ulangi foto sampai minimal 8, supaya satu baris tidak bolong di layar lebar
function fill(photos: Photo[]) {
    const result: Photo[] = [];
    while (photos.length > 0 && result.length < 8) result.push(...photos);
    return result;
}

export default function MomentsMarquee({ photos }: { photos: Photo[] }) {
    const base = fill(photos);

    // tiap baris mulai dari foto yang berbeda
    const rows = [0, 1, 2].map((row) => {
        const start = Math.floor((base.length / 3) * row);
        return [...base.slice(start), ...base.slice(0, start)];
    });

    return (
        <div className="mt-12 space-y-4">
            <style>{css}</style>

            {rows.map((items, row) => (
                <div key={row} className="moments-row overflow-hidden">
                    <div
                        className="moments-track flex w-max"
                        style={{
                            animationDuration: `${items.length * (row === 1 ? 7 : 6)}s`,
                            animationDirection:
                                row === 1 ? "reverse" : "normal",
                        }}
                    >
                        {/* digandakan agar putarannya mulus */}
                        {[...items, ...items].map((photo, i) => (
                            <div
                                key={`${photo.id}-${i}`}
                                className="shrink-0 pr-4"
                                aria-hidden={i >= photos.length}
                            >
                                <img
                                    src={photo.image_url}
                                    alt={photo.alt ?? "Momen di Kiat Coffee"}
                                    className="h-32 w-48 rounded-2xl object-cover sm:h-44 sm:w-64"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
