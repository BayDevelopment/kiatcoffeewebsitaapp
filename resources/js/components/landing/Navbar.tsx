import { Link, usePage } from "@inertiajs/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { button } from "@/components/landing/shared";
import { dashboard, login } from "@/routes";

const navLinks = [
    ["Home", "/#home"],
    ["About", "/#about"],
    ["Our Menu", "/#menu"],
    ["Gallery", "/#gallery"],
    ["Contact", "/#contact"],
];

export default function Navbar() {
    const { auth } = usePage().props as any;
    const [open, setOpen] = useState(false);

    const account = (
        <Link
            href={auth.user ? dashboard() : login()}
            className={`${button} bg-[#171717] text-white`}
        >
            {auth.user ? "Dashboard" : "Get Started"} <ArrowUpRight size={15} />
        </Link>
    );

    const links = navLinks.map(([label, href]) => (
        <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="rounded-full px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-[#f6c844]/20 hover:text-black"
        >
            {label}
        </a>
    ));

    return (
        <header className="fixed inset-x-0 top-4 z-50 px-4">
            <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-black/5 bg-white/80 pr-2 pl-5 shadow-lg backdrop-blur-xl">
                <a href="/#home">
                    <img
                        src="/logo-navbar-v2.png"
                        alt="Kiat Coffee"
                        className="h-10 w-auto"
                    />
                </a>

                <div className="hidden items-center gap-1 lg:flex">{links}</div>
                <div className="hidden lg:block">{account}</div>

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    className="rounded-full bg-[#f5f1e7] p-3 lg:hidden"
                    aria-label={open ? "Tutup menu" : "Buka menu"}
                    aria-expanded={open}
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </nav>

            {open && (
                <div className="mx-auto mt-2 flex max-w-6xl flex-col gap-2 rounded-3xl bg-white p-4 shadow-xl lg:hidden">
                    {links}
                    {account}
                </div>
            )}
        </header>
    );
}
