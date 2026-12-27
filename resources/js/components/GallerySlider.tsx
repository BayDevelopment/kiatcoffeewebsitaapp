import { useState } from 'react';

type Photo = { id: number; image_url: string; alt: string | null };

const PER_PAGE = 6;

export default function GallerySlider({ photos }: { photos: Photo[] }) {
    const [page, setPage] = useState(0);
    const pages = Math.ceil(photos.length / PER_PAGE);
    const current = Math.min(page, Math.max(pages - 1, 0));
    const visible = photos.slice(current * PER_PAGE, (current + 1) * PER_PAGE);

    const button =
        'h-11 w-11 rounded-full bg-[#f6c844] text-xl disabled:cursor-not-allowed disabled:opacity-40';

    return (
        <div className="mt-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((photo) => (
                    <img
                        key={photo.id}
                        src={photo.image_url}
                        alt={photo.alt ?? 'Galeri Kiat Coffee'}
                        loading="lazy"
                        className="h-80 w-full rounded-3xl object-cover"
                    />
                ))}
            </div>

            {pages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                        type="button"
                        className={button}
                        disabled={current === 0}
                        onClick={() => setPage(current - 1)}
                        aria-label="Foto sebelumnya"
                    >
                        ‹
                    </button>
                    <span className="text-sm text-gray-600">
                        {current + 1} / {pages}
                    </span>
                    <button
                        type="button"
                        className={button}
                        disabled={current === pages - 1}
                        onClick={() => setPage(current + 1)}
                        aria-label="Foto berikutnya"
                    >
                        ›
                    </button>
                </div>
            )}
        </div>
    );
}
