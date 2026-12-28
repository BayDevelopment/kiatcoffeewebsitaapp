import { Camera } from "lucide-react";
import { wrap } from "./shared";

// Ganti USERNAME dengan akun Instagram asli Kiat Coffee
const instagramUrl = "https://instagram.com/USERNAME";

export default function Footer() {
    return (
        <footer className="bg-[#111111] py-9 text-white">
            <div
                className={`${wrap} flex flex-col items-center justify-between gap-6 sm:flex-row`}
            >
                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Kiat Coffee. All rights
                    reserved.
                </p>
                <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-3 text-xs font-bold hover:border-[#f6c844] hover:text-[#f6c844]"
                >
                    <Camera size={17} />
                    Instagram
                </a>
            </div>
        </footer>
    );
}
