const box = "animate-pulse bg-black/10";

export function MenuSkeleton() {
    return (
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
                <div key={i} className="overflow-hidden rounded-3xl bg-white">
                    <div className={`${box} h-60`} />
                    <div className="space-y-3 p-6">
                        <div className={`${box} h-5 w-1/2 rounded`} />
                        <div className={`${box} h-4 w-full rounded`} />
                        <div className={`${box} h-4 w-1/3 rounded`} />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function AboutSkeleton() {
    return <div className={`${box} aspect-square w-full rounded-3xl`} />;
}

export function MomentsSkeleton() {
    return (
        <div className="mt-12 space-y-4 overflow-hidden">
            {[1, 2, 3].map((row) => (
                <div key={row} className="flex gap-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div
                            key={i}
                            className={`${box} h-32 w-48 shrink-0 rounded-2xl sm:h-44 sm:w-64`}
                        />
                    ))}
                </div>
            ))}
        </div>
    );
}
