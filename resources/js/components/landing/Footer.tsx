import { ArrowUp, Camera, MessageCircle, Music2 } from 'lucide-react';
import { Logo, wrap } from './shared';

// Ganti dengan akun asli Kiat Coffee
const socials = [
    {
        label: 'Instagram',
        icon: Camera,
        href: 'https://instagram.com/USERNAME',
    },
    { label: 'TikTok', icon: Music2, href: 'https://tiktok.com/@USERNAME' },
    {
        label: 'WhatsApp',
        icon: MessageCircle,
        href: 'https://wa.me/628XXXXXXXXXX',
    },
];

export default function Footer() {
    return (
        <footer className="bg-[#111111] py-9 text-white">
            <div
                className={`${wrap} flex flex-col items-center justify-between gap-6 sm:flex-row`}
            >
                <Logo />
                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Kiat Coffee. All rights
                    reserved.
                </p>
                <div className="flex gap-3">
                    {socials.map(({ label, icon: Icon, href }) => (
                        <a
                            key={label}
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={label}
                            className="rounded-full border border-white/15 p-3 hover:border-[#f6c844] hover:text-[#f6c844]"
                        >
                            <Icon size={17} />
                        </a>
                    ))}
                    <a
                        href="#home"
                        aria-label="Kembali ke atas"
                        className="rounded-full bg-[#f6c844] p-3 text-black"
                    >
                        <ArrowUp size={17} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
