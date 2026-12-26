import { Head, Link, usePage } from "@inertiajs/react";
import {
    ArrowDown,
    ArrowUp,
    ArrowUpRight,
    Clock3,
    Coffee,
    Instagram,
    MapPin,
    Menu,
    MessageCircle,
    Music2,
    X,
} from "lucide-react";
import { useState } from "react";

import { dashboard, login } from "@/routes";

const img = (id: string) =>
    `https://images.unsplash.com/photo-${id}?w=900&q=85`;

const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Our Menu", "#menu"],
    ["Gallery", "#gallery"],
    ["Contact", "#contact"],
];

const menuItems = [
    {
        name: "Signature Coffee",
        desc: "Pilihan kopi spesial dengan cita rasa khas.",
        price: "Rp18.000",
        image: img("1461023058943-07fcbe16d735"),
    },
    {
        name: "Creamy Latte",
        desc: "Perpaduan espresso dan susu yang lembut.",
        price: "Rp22.000",
        image: img("1495474472287-4d71bcdd2085"),
    },
    {
        name: "Fresh Coffee",
        desc: "Kesegaran kopi untuk menemani harimu.",
        price: "Rp20.000",
        image: img("1514432324607-a09d9b4aefdd"),
    },
];

const gallery = [
    img("1442512595331-e89e73853f31"),
    img("1495474472287-4d71bcdd2085"),
    img("1445116572660-236099ec97a0"),
];

// Ganti dengan akun asli Kiat Coffee
const socials = [
    {
        label: "Instagram",
        icon: Instagram,
        href: "https://instagram.com/USERNAME",
    },
    { label: "TikTok", icon: Music2, href: "https://tiktok.com/@USERNAME" },
    {
        label: "WhatsApp",
        icon: MessageCircle,
        href: "https://wa.me/628XXXXXXXXXX",
    },
];

const wrap = "relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10";
const title =
    "text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl";
const button =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold transition hover:-translate-y-0.5";

function Blob({
    className = "",
    solid = false,
}: {
    className?: string;
    solid?: boolean;
}) {
    return (
        <div
            aria-hidden="true"
            className={`blob pointer-events-none absolute ${solid ? "" : "blur-3xl"} ${className}`}
        />
    );
}

export default function Welcome() {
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
            className="text-sm font-semibold text-gray-600 hover:text-[#b18412]"
        >
            {label}
        </a>
    ));

    const logo = (
        <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f6c844] text-black">
                <Coffee size={22} />
            </span>
            <span className="text-xl font-extrabold">Kiat Coffee</span>
        </a>
    );

    return (
        <>
            <Head title="Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon">
                <meta
                    name="description"
                    content="Kiat Coffee, tempat nongkrong santai dan menikmati kopi di Kota Cilegon."
                />
            </Head>

            <div className="min-h-screen overflow-x-clip bg-[#fffefa] font-sans text-[#171717]">
                <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#fffefa]/90 backdrop-blur-xl">
                    <nav
                        className={`${wrap} flex h-[76px] items-center justify-between`}
                    >
                        {logo}
                        <div className="hidden items-center gap-9 md:flex">
                            {links}
                        </div>
                        <div className="hidden md:block">{account}</div>
                        <button
                            onClick={() => setOpen(!open)}
                            className="rounded-xl bg-[#f5f1e7] p-2 md:hidden"
                            aria-label="Buka menu"
                            aria-expanded={open}
                        >
                            {open ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </nav>
                    {open && (
                        <div className="flex flex-col gap-5 bg-[#fffefa] px-6 py-5 shadow-xl md:hidden">
                            {links}
                            {account}
                        </div>
                    )}
                </header>

                <main>
                    <section
                        id="home"
                        className="relative overflow-hidden pb-24 pt-36 lg:pt-44"
                    >
                        <Blob className="-left-40 top-20 h-[450px] w-[450px] bg-[#f6c844]/25" />
                        <Blob className="-right-32 top-40 h-[500px] w-[500px] bg-[#f6c844]/15" />

                        <div
                            className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}
                        >
                            <div>
                                <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
                                    More Than
                                    <br />
                                    Just A Coffee.
                                </h1>
                                <p className="mt-7 max-w-lg leading-8 text-gray-600">
                                    Tempat menikmati secangkir kopi, berbagi
                                    cerita, dan menghabiskan waktu bersama
                                    orang-orang tersayang di Cilegon.
                                </p>
                                <div className="mt-9 flex flex-wrap gap-3">
                                    <a
                                        href="#menu"
                                        className={`${button} bg-[#171717] text-white`}
                                    >
                                        Explore Our Menu <ArrowDown size={15} />
                                    </a>
                                    <a
                                        href="#about"
                                        className={`${button} border border-black/15`}
                                    >
                                        Discover More
                                    </a>
                                </div>
                            </div>

                            <div className="relative mx-auto w-full max-w-[480px]">
                                <Blob
                                    solid
                                    className="-inset-6 bg-[#f6c844]/50 sm:-inset-10"
                                />
                                <img
                                    src={img("1442512595331-e89e73853f31")}
                                    alt="Suasana coffee shop Kiat Coffee"
                                    className="relative aspect-[4/4.4] w-full rounded-[42%_42%_28px_28px] border-8 border-white object-cover shadow-2xl"
                                />
                            </div>
                        </div>
                    </section>

                    <section
                        id="about"
                        className="relative overflow-hidden py-24 lg:py-32"
                    >
                        <Blob className="-left-40 top-1/3 h-80 w-80 bg-[#f6c844]/20" />
                        <div
                            className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}
                        >
                            <div className="relative isolate grid grid-cols-2 gap-4">
                                <Blob
                                    solid
                                    className="-inset-6 -z-10 bg-[#f6c844]/30"
                                />
                                <img
                                    src={img("1495474472287-4d71bcdd2085")}
                                    alt="Seduhan kopi"
                                    className="mt-10 h-72 w-full rounded-3xl object-cover sm:h-80"
                                />
                                <img
                                    src={img("1501339847302-ac426a4a7cbb")}
                                    alt="Interior coffee shop"
                                    className="h-72 w-full rounded-3xl object-cover sm:h-80"
                                />
                            </div>
                            <div>
                                <h2 className={title}>
                                    A Little Coffee, A Lot Of Stories.
                                </h2>
                                <p className="mt-6 leading-8 text-gray-600">
                                    Kiat Coffee hadir sebagai tempat untuk
                                    menikmati waktu dengan lebih santai.
                                    Secangkir kopi bukan hanya tentang rasa,
                                    tetapi juga cerita dan kebersamaan.
                                </p>
                                <p className="mt-4 leading-8 text-gray-600">
                                    Cocok untuk bertemu teman, menyelesaikan
                                    pekerjaan, atau sekadar menikmati waktu
                                    luang.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section
                        id="menu"
                        className="relative overflow-hidden bg-[#f7f5ee] py-24"
                    >
                        <Blob className="-right-40 top-20 h-96 w-96 bg-[#f6c844]/25" />
                        <div className={wrap}>
                            <h2 className={title}>Our Special Menu</h2>
                            <p className="mt-4 text-gray-600">
                                Minuman untuk menemani setiap momen terbaikmu.
                            </p>
                            <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                                {menuItems.map((item) => (
                                    <article
                                        key={item.name}
                                        className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                            className="h-60 w-full object-cover"
                                        />
                                        <div className="p-6">
                                            <h3 className="text-lg font-extrabold">
                                                {item.name}
                                            </h3>
                                            <p className="mt-2 text-sm leading-7 text-gray-600">
                                                {item.desc}
                                            </p>
                                            <p className="mt-5 text-sm font-bold text-[#946c0a]">
                                                Mulai dari {item.price}
                                            </p>
                                        </div>
                                    </article>
                                ))}
                            </div>
                            <div className="mt-12 text-center">
                                <Link
                                    href="/produk"
                                    className={`${button} bg-[#171717] text-white`}
                                >
                                    Lihat Selengkapnya{" "}
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </section>

                    <section
                        id="gallery"
                        className="relative overflow-hidden py-24"
                    >
                        <Blob className="-left-32 top-10 h-80 w-80 bg-[#f6c844]/20" />
                        <Blob className="-right-32 bottom-0 h-96 w-96 bg-[#f6c844]/15" />
                        <div className={wrap}>
                            <h2 className={`${title} text-center`}>
                                Moments At Kiat
                            </h2>
                            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {gallery.map((src, i) => (
                                    <img
                                        key={src}
                                        src={src}
                                        alt={`Galeri Kiat Coffee ${i + 1}`}
                                        loading="lazy"
                                        className="h-80 w-full rounded-3xl object-cover"
                                    />
                                ))}
                            </div>
                        </div>
                    </section>

                    <section
                        id="contact"
                        className="relative overflow-hidden bg-[#171717] py-28 text-center text-white"
                    >
                        <Blob className="-right-32 -top-40 h-[500px] w-[500px] bg-[#f6c844]/20" />
                        <Blob className="-bottom-40 -left-40 h-[400px] w-[400px] bg-[#f6c844]/10" />
                        <div className={wrap}>
                            <h2 className={title}>
                                Good Coffee, Great Company.
                            </h2>
                            <p className="mx-auto mt-6 max-w-xl leading-8 text-gray-300">
                                Kami tunggu kedatanganmu di Kiat Coffee!
                            </p>
                            <a
                                href="https://www.google.com/maps/search/?api=1&query=Kiat+Coffee+Cilegon"
                                target="_blank"
                                rel="noreferrer"
                                className={`${button} mt-9 bg-[#f6c844] text-black`}
                            >
                                Find Our Location <ArrowUpRight size={16} />
                            </a>
                            <div className="mt-12 flex justify-center gap-7 text-xs text-gray-400">
                                <span className="flex items-center gap-2">
                                    <MapPin size={15} /> Cilegon, Banten
                                </span>
                                <span className="flex items-center gap-2">
                                    <Clock3 size={15} /> Come & Enjoy
                                </span>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="bg-[#111111] py-9 text-white">
                    <div
                        className={`${wrap} flex flex-col items-center justify-between gap-6 sm:flex-row`}
                    >
                        {logo}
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
            </div>
        </>
    );
}
