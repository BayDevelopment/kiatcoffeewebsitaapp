import { usePage } from "@inertiajs/react";
import { ArrowUp } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import { wrap } from "./shared";

export default function Footer({ instagram }: { instagram?: string | null }) {
    return (
        <footer className="bg-[#111111] py-9 text-white">
            <div
                className={`${wrap} flex flex-col items-center justify-between gap-6 sm:flex-row`}
            >
                <p className="text-xs text-gray-400">
                    © {new Date().getFullYear()} Kiat Coffee. All rights
                    reserved.
                </p>
                <div className="flex gap-3">
                    {instagram && (
                        <a
                            href={`https://instagram.com/${instagram}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Instagram Kiat Coffee"
                            className="rounded-full border border-white/15 p-3 hover:border-[#f6c844] hover:text-[#f6c844]"
                        >
                            <FaInstagram size={17} />
                        </a>
                    )}
                    <button
                        type="button"
                        onClick={() =>
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                        aria-label="Kembali ke atas"
                        className="rounded-full bg-[#f6c844] p-3 text-black"
                    >
                        <ArrowUp size={17} />
                    </button>
                </div>
            </div>
        </footer>
    );
}
