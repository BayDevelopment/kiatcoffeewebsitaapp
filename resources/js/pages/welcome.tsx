import { Deferred, Head, Link } from "@inertiajs/react";
import {
    ArrowDown,
    ArrowUpRight,
    Clock3,
    Coffee,
    Mail,
    MapPin,
    Phone,
    UtensilsCrossed,
} from "lucide-react";
import {
    AboutSkeleton,
    MenuSkeleton,
    MomentsSkeleton,
} from "@/components/landing/Skeletons";
import MomentsMarquee from "@/components/MomentsMarquee";
import Footer from "@/components/landing/Footer";
import Navbar from "@/components/landing/Navbar";
import { Blob, button, title, wrap } from "@/components/landing/shared";
import StoryCarousel from "@/components/StoryCarousel";

type Photo = { id: number; image_url: string; alt: string | null };

type MenuItem = {
    id: number;
    name: string;
    category: "makanan" | "minuman";
    desc: string | null;
    image: string | null;
    price: number | null;
    startsFrom: boolean;
    isBestSeller: boolean;
    isNew: boolean;
};

type Location = {
    address: string;
    phone: string;
    email: string;
    weekday_hours: string | null;
    weekend_hours: string | null;
    embed_url: string;
};

type Props = {
    menuItems?: MenuItem[];
    galleries?: Photo[];
    moments?: Photo[];
    location?: Location | null;
    instagram?: string | null;
};

const img = (id: string) =>
    `https://images.unsplash.com/photo-${id}?w=900&q=85`;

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

// blob yang sama untuk semua section; flip menukar sisi kiri dan kanan
function SectionBlobs({ flip = false }: { flip?: boolean }) {
    return (
        <>
            <Blob
                className={`top-16 h-96 w-96 bg-[#f6c844]/20 ${flip ? "-right-40" : "-left-40"}`}
            />
            <Blob
                className={`bottom-10 h-80 w-80 bg-[#f6c844]/15 ${flip ? "-left-32" : "-right-32"}`}
            />
        </>
    );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
    return (
        <span className="mb-4 inline-block rounded-full bg-[#f6c844]/25 px-4 py-1.5 text-xs font-bold tracking-widest text-[#946c0a] uppercase">
            {children}
        </span>
    );
}

function MenuImage({ item }: { item: MenuItem }) {
    if (item.image) {
        return (
            <img
                src={item.image}
                alt={item.name}
                loading="lazy"
                className="h-60 w-full object-cover"
            />
        );
    }

    const Icon = item.category === "makanan" ? UtensilsCrossed : Coffee;

    return (
        <div className="flex h-60 w-full items-center justify-center bg-gradient-to-br from-[#fbe7a8] to-[#fdf6e0]">
            <span className="flex size-24 items-center justify-center rounded-full bg-white text-[#946c0a] shadow-sm">
                <Icon size={40} aria-hidden="true" />
            </span>
        </div>
    );
}

export default function Welcome({
    menuItems = [],
    galleries,
    moments,
    location,
    instagram,
}: Props) {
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
                        className="relative overflow-hidden pt-36 pb-24 lg:pt-44"
                    >
                        <Blob className="top-20 -left-40 h-[450px] w-[450px] bg-[#f6c844]/25" />
                        <Blob className="top-40 -right-32 h-[500px] w-[500px] bg-[#f6c844]/15" />
                        <div
                            className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}
                        >
                            <div>
                                <h1 className="text-5xl leading-[1.1] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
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
                        className="relative isolate overflow-hidden py-24"
                    >
                        <SectionBlobs />
                        <div
                            className={`${wrap} grid items-center gap-16 lg:grid-cols-2`}
                        >
                            <div className="relative isolate py-8">
                                <Blob
                                    solid
                                    className="-inset-6 -z-10 bg-[#f6c844]/30"
                                />
                                <Deferred
                                    data="galleries"
                                    fallback={<AboutSkeleton />}
                                >
                                    <StoryCarousel
                                        photos={aboutPhotos.map((p) => ({
                                            src: p.image_url,
                                            alt: p.alt ?? "Suasana Kiat Coffee",
                                        }))}
                                    />
                                </Deferred>
                            </div>
                            <div>
                                <Eyebrow>Tentang kami</Eyebrow>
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
                        className="relative isolate overflow-hidden py-24"
                    >
                        <SectionBlobs flip />
                        <div className={wrap}>
                            <Eyebrow>Menu</Eyebrow>
                            <h2 className={title}>Our Special Menu</h2>
                            <p className="mt-4 text-gray-600">
                                Minuman dan makanan untuk menemani setiap momen
                                terbaikmu.
                            </p>

                            <Deferred
                                data="menuItems"
                                fallback={<MenuSkeleton />}
                            >
                                {menuItems.length === 0 ? (
                                    <div className="mt-12 flex flex-col items-center py-8 text-center">
                                        <Coffee
                                            size={48}
                                            className="text-[#946c0a]"
                                        />
                                        <p className="mt-4 text-lg font-extrabold">
                                            Produk belum ready
                                        </p>
                                        <p className="mt-2 text-sm text-gray-600">
                                            Menu andalan kami sedang disiapkan.
                                            Cek lagi nanti, ya!
                                        </p>
                                    </div>
                                ) : (
                                    <>
                                        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                                            {menuItems.map((item) => (
                                                <article
                                                    key={item.id}
                                                    className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                                                >
                                                    <div className="relative">
                                                        <MenuImage
                                                            item={item}
                                                        />
                                                        <div className="absolute top-4 left-4 flex gap-2">
                                                            {item.isBestSeller && (
                                                                <span className="rounded-full bg-[#f6c844] px-3 py-1 text-xs font-bold text-[#171717]">
                                                                    Best Seller
                                                                </span>
                                                            )}
                                                            {item.isNew && (
                                                                <span className="rounded-full bg-[#171717] px-3 py-1 text-xs font-bold text-white">
                                                                    New
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="p-6">
                                                        <h3 className="text-lg font-extrabold">
                                                            {item.name}
                                                        </h3>
                                                        <p className="mt-2 text-sm leading-7 text-gray-600">
                                                            {item.desc}
                                                        </p>
                                                        {item.price != null && (
                                                            <p className="mt-5 text-sm font-bold text-[#946c0a]">
                                                                {item.startsFrom &&
                                                                    "Mulai dari "}
                                                                Rp{" "}
                                                                {item.price.toLocaleString(
                                                                    "id-ID",
                                                                )}
                                                            </p>
                                                        )}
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
                                    </>
                                )}
                            </Deferred>
                        </div>
                    </section>

                    {/* Gallery */}
                    <section
                        id="gallery"
                        className="relative isolate overflow-hidden py-24"
                    >
                        <SectionBlobs />
                        <div className={`${wrap} text-center`}>
                            <Eyebrow>Galeri</Eyebrow>
                            <h2 className={`${title} text-center`}>
                                Moments At Kiat
                            </h2>
                        </div>
                        <div className="relative">
                            <Deferred
                                data="moments"
                                fallback={<MomentsSkeleton />}
                            >
                                <MomentsMarquee photos={momentPhotos} />
                            </Deferred>
                        </div>
                    </section>

                    {/* Contact */}
                    <section
                        id="contact"
                        className="relative isolate overflow-hidden py-24"
                    >
                        <SectionBlobs flip />
                        <div
                            className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}
                        >
                            <div>
                                <Eyebrow>Kunjungi kami</Eyebrow>
                                <h2 className={title}>
                                    Good Coffee, Great Company.
                                </h2>
                                <p className="mt-6 leading-8 text-gray-600">
                                    Kami tunggu kedatanganmu di Kiat Coffee!
                                </p>
                                {location && (
                                    <ul className="mt-8 space-y-4 rounded-3xl border border-black/5 bg-white/80 p-6 text-sm text-gray-600 shadow-sm">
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
                                    className={`${button} mt-9 bg-[#171717] text-white`}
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
                                    className="h-96 w-full rounded-3xl border-8 border-white shadow-xl"
                                />
                            )}
                        </div>
                    </section>
                </main>

                <Footer instagram={instagram} />
            </div>
        </>
    );
}
