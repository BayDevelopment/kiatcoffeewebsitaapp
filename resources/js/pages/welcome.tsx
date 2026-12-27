import { Head, Link } from "@inertiajs/react";
import {
    ArrowDown,
    ArrowUpRight,
    Clock3,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";
import GallerySlider from "@/components/GallerySlider";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import { Blob, button, title, wrap } from "@/components/landing/shared";
import StoryCarousel from "@/components/StoryCarousel";

type Photo = { id: number; image_url: string; alt: string | null };

type Location = {
    address: string;
    phone: string;
    email: string;
    weekday_hours: string | null;
    weekend_hours: string | null;
    embed_url: string;
};

type Props = {
    galleries?: Photo[];
    moments?: Photo[];
    location?: Location | null;
};

const img = (id: string) =>
    `https://images.unsplash.com/photo-${id}?w=900&q=85`;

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

// dipakai kalau database masih kosong
const toPhotos = (ids: string[], alt: string): Photo[] =>
    ids.map((id, i) => ({ id: i, image_url: img(id), alt }));

const defaultGalleries = toPhotos(
    [
        "1495474472287-4d71bcdd2085",
        "1501339847302-ac426a4a7cbb",
        "1509042239860-f550ce710b93",
        "1554118811-1e0d58224f24",
    ],
    "Suasana Kiat Coffee",
);

const defaultMoments = toPhotos(
    [
        "1442512595331-e89e73853f31",
        "1495474472287-4d71bcdd2085",
        "1445116572660-236099ec97a0",
    ],
    "Momen di Kiat Coffee",
);

export default function Welcome({ galleries, moments, location }: Props) {
    const aboutPhotos = galleries?.length ? galleries : defaultGalleries;
    const momentPhotos = moments?.length ? moments : defaultMoments;

    return (
        <>
            <Head title="Kiat Coffee - Tempat Nongkrong Santai di Kota Cilegon">
                <meta
                    name="description"
                    content="Kiat Coffee, tempat nongkrong santai dan menikmati kopi di Kota Cilegon."
                />
            </Head>

            <div className="min-h-screen overflow-x-clip bg-[#fffefa] font-sans text-[#171717]">
                <Navbar />

                <main>
                    {/* Hero */}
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

                    {/* About */}
                    <section
                        id="about"
                        className="relative overflow-hidden py-24 lg:py-32"
                    >
                        <Blob className="-left-40 top-1/3 h-80 w-80 bg-[#f6c844]/20" />
                        <div
                            className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}
                        >
                            <div className="relative isolate py-8">
                                <Blob
                                    solid
                                    className="-inset-6 -z-10 bg-[#f6c844]/30"
                                />
                                <StoryCarousel
                                    photos={aboutPhotos.map((p) => ({
                                        src: p.image_url,
                                        alt: p.alt ?? "Suasana Kiat Coffee",
                                    }))}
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

                    {/* Menu */}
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
                                    href="/menu"
                                    className={`${button} bg-[#171717] text-white`}
                                >
                                    Lihat Selengkapnya{" "}
                                    <ArrowUpRight size={15} />
                                </Link>
                            </div>
                        </div>
                    </section>

                    {/* Gallery */}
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
                            <GallerySlider photos={momentPhotos} />
                        </div>
                    </section>

                    {/* Contact */}
                    <section
                        id="contact"
                        className="relative overflow-hidden bg-[#171717] py-28 text-white"
                    >
                        <Blob className="-right-32 -top-40 h-[500px] w-[500px] bg-[#f6c844]/20" />
                        <Blob className="-bottom-40 -left-40 h-[400px] w-[400px] bg-[#f6c844]/10" />
                        <div
                            className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}
                        >
                            <div>
                                <h2 className={title}>
                                    Good Coffee, Great Company.
                                </h2>
                                <p className="mt-6 leading-8 text-gray-300">
                                    Kami tunggu kedatanganmu di Kiat Coffee!
                                </p>
                                {location && (
                                    <ul className="mt-8 space-y-4 text-sm text-gray-300">
                                        <li className="flex items-center gap-3">
                                            <MapPin size={16} />{" "}
                                            {location.address}
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <Phone size={16} />
                                            <a href={`tel:${location.phone}`}>
                                                {location.phone}
                                            </a>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <Mail size={16} />
                                            <a
                                                href={`mailto:${location.email}`}
                                            >
                                                {location.email}
                                            </a>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <Clock3
                                                size={16}
                                                className="mt-0.5"
                                            />
                                            <div>
                                                <p>
                                                    Senin - Jumat:{" "}
                                                    {location.weekday_hours}
                                                </p>
                                                <p>
                                                    Sabtu - Minggu:{" "}
                                                    {location.weekend_hours}
                                                </p>
                                            </div>
                                        </li>
                                    </ul>
                                )}
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Kiat+Coffee+Cilegon"
                                    target="_blank"
                                    rel="noreferrer"
                                    className={`${button} mt-9 bg-[#f6c844] text-black`}
                                >
                                    Find Our Location <ArrowUpRight size={16} />
                                </a>
                            </div>
                            {location && (
                                <iframe
                                    src={location.embed_url}
                                    title="Lokasi Kiat Coffee"
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="h-96 w-full rounded-3xl border-0"
                                />
                            )}
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}
