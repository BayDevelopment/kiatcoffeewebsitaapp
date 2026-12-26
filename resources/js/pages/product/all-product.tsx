import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

type Product = {
    id: number;
    name: string;
    slug: string;
    category: "makanan" | "minuman";
    price: number | null;
    image_url: string | null;
    sizes: { price: number }[];
};

const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

const label = (p: Product) => {
    if (p.category === "makanan") return rupiah(p.price ?? 0);
    return p.sizes.length
        ? `Mulai dari ${rupiah(p.sizes[0].price)}`
        : "Harga belum tersedia";
};

export default function AllProduk({ products }: { products: Product[] }) {
    const [filter, setFilter] = useState("semua");
    const list = products.filter(
        (p) => filter === "semua" || p.category === filter,
    );

    return (
        <>
            <Head title="Semua Produk - Kiat Coffee" />
            <main className="relative min-h-screen overflow-hidden bg-[#fffefa] px-5 py-12 text-[#171717]">
                <div
                    aria-hidden="true"
                    className="blob pointer-events-none absolute -right-32 -top-20 h-96 w-96 bg-[#f6c844]/25 blur-3xl"
                />
                <div className="relative mx-auto max-w-6xl">
                    <Link
                        href="/"
                        className="text-sm font-semibold text-gray-600"
                    >
                        Kembali ke beranda
                    </Link>
                    <h1 className="mt-6 text-4xl font-extrabold">
                        Semua Produk
                    </h1>

                    <div className="mt-6 flex gap-2">
                        {["semua", "makanan", "minuman"].map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                aria-pressed={filter === f}
                                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize ${filter === f ? "bg-[#171717] text-white" : "bg-[#f5f1e7]"}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {list.length === 0 && (
                        <p className="mt-10 text-gray-600">
                            Belum ada produk di kategori ini.
                        </p>
                    )}

                    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {list.map((p) => (
                            <Link
                                key={p.id}
                                href={`/produk/${p.slug}`}
                                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-xl"
                            >
                                {p.image_url ? (
                                    <img
                                        src={p.image_url}
                                        alt={p.name}
                                        loading="lazy"
                                        className="h-56 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-56 items-center justify-center bg-[#f5f1e7] text-sm text-gray-500">
                                        Belum ada foto
                                    </div>
                                )}
                                <div className="p-5">
                                    <h2 className="text-lg font-bold">
                                        {p.name}
                                    </h2>
                                    <p className="mt-2 text-sm font-semibold text-[#946c0a]">
                                        {label(p)}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
}
