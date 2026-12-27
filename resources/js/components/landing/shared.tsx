import { Coffee } from 'lucide-react';

export const wrap = 'relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10';
export const title =
    'text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl';
export const button =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold transition hover:-translate-y-0.5';

export function Blob({
    className = '',
    solid = false,
}: {
    className?: string;
    solid?: boolean;
}) {
    return (
        <div
            aria-hidden="true"
            className={`blob pointer-events-none absolute ${solid ? '' : 'blur-3xl'} ${className}`}
        />
    );
}

export function Logo() {
    return (
        <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f6c844] text-black">
                <Coffee size={22} />
            </span>
            <span className="text-xl font-extrabold">Kiat Coffee</span>
        </a>
    );
}
