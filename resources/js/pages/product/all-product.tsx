import { Head, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Coffee,
    UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import Footer from "@/components/landing/Footer";
import { Blob, title, wrap } from "@/components/landing/shared";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";

type Product = {
    id: number;
    name: string;
    description: string | null;
    category: "makanan" | "minuman";
    price: number | null;
    image_url: string | null;
    sizes: { size: "small" | "medium" | "large"; price: number }[];
    isBestSeller: boolean;
    isNew: boolean;
};

type Paginated = {
    data: Product[];
    current_page: number;
    last_page: number;
    prev_page_url: string | null;
    next_page_url: string | null;
};

type Props = {
    products: Paginated;
    kategori: "semua" | "makanan" | "minuman";
    instagram?: string | null;
};

const rupiah = (n: number) => `Rp ${Number(n).toLocaleString("id-ID")}`;

function priceLabel(p: Product) {
    if (p.category === "makanan") {
        return p.price != null ? rupiah(p.price) : "Harga belum tersedia";
    }

    if (p.sizes.length === 0) return "Harga belum tersedia";

    return rupiah(p.sizes[0].price);
}

function ProductBadges({ product }: { product: Product }) {
    if (!product.isBestSeller && !product.isNew) return null;

    return (
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {product.isBestSeller && (
                <span className="rounded-full bg-[#f6c844] px-3 py-1 text-xs font-bold text-[#171717]">
                    Best Seller
                </span>
            )}
            {product.isNew && (
                <span className="rounded-full bg-[#171717] px-3 py-1 text-xs font-bold text-white">
                    New
                </span>
            )}
        </div>
    );
}

function ProductImage({
    product,
    className,
}: {
    product: Product;
    className: string;
}) {
    const Icon = product.category === "makanan" ? UtensilsCrossed : Coffee;

    return product.image_url ? (
        <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className={`${className} w-full object-cover`}
        />
    ) : (
        <div
            className={`${className} flex w-full items-center justify-center bg-gradient-to-br from-[#fbe7a8] to-[#fdf6e0]`}
        >
            <span className="flex size-20 items-center justify-center rounded-full bg-white text-[#946c0a] shadow-sm">
                <Icon size={34} aria-hidden="true" />
            </span>
        </div>
    );
}

const sizeOrder = ["small", "medium", "large"];

function ProductPrice({ product }: { product: Product }) {
    const sizes = [...product.sizes].sort(
        (a, b) => sizeOrder.indexOf(a.size) - sizeOrder.indexOf(b.size),
    );
    const [chosen, setChosen] = useState<string | null>(null);
    const active = sizes.find((s) => s.size === chosen) ?? sizes[0];
    const hasSizes = product.category === "minuman" && sizes.length > 0;

    return (
        <div className="mt-4 border-t border-black/5 pt-4">
            {hasSizes && (
                // z-10 supaya tombol ukuran berada di atas tombol detail kartu
                <div
                    role="group"
                    aria-label={`Pilih ukuran ${product.name}`}
                    className="relative z-10 mb-3 flex gap-1 rounded-full bg-[#f5f1e7] p-1"
                >
                    {sizes.map((s) => (
                        <button
                            key={s.size}
                            type="button"
                            aria-pressed={active.size === s.size}
                            onClick={() => setChosen(s.size)}
                            className={`flex-1 cursor-pointer rounded-full py-1.5 text-xs font-bold capitalize transition ${active.size === s.size ? "bg-[#171717] text-white shadow-sm" : "text-gray-600 hover:bg-white"}`}
                        >
                            {s.size}
                        </button>
                    ))}
                </div>
            )}
            <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs text-gray-500">Harga</span>
                <span
                    aria-live="polite"
                    className="text-lg font-extrabold text-[#946c0a]"
                >
                    {hasSizes ? rupiah(active.price) : priceLabel(product)}
                </span>
            </div>
        </div>
    );
}

const pageButton =
    "inline-flex items-center gap-1 rounded-full border border-black/15 px-5 py-2 text-sm font-semibold";

function PageLink({
    url,
    children,
}: {
    url: string | null;
    children: React.ReactNode;
}) {
    return url ? (
        <Link href={url} className={`${pageButton} hover:bg-[#f6c844]/20`}>
            {children}
        </Link>
    ) : (
        <span className={`${pageButton} opacity-40`}>{children}</span>
    );
}

export default function AllProduk({ products, kategori, instagram }: Props) {
    const [selected, setSelected] = useState<Product | null>(null);

    return (
        <>
            <Head title="Semua Produk - Kiat Coffee" />

            <div className="flex min-h-screen flex-col overflow-x-clip bg-[#fffefa] font-sans text-[#171717]">
                <main className="relative isolate flex-1 overflow-hidden py-10">
                    <Blob className="top-16 -left-40 h-96 w-96 bg-[#f6c844]/20" />
                    <Blob className="top-1/3 -right-40 h-96 w-96 bg-[#f6c844]/25" />

                    <div className={wrap}>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:bg-[#f6c844]/20"
                        >
                            <ArrowLeft size={16} /> Kembali
                        </Link>

                        <div className="mt-10 text-center">
                            <span className="mb-4 inline-block rounded-full bg-[#f6c844]/25 px-4 py-1.5 text-xs font-bold tracking-widest text-[#946c0a] uppercase">
                                Menu Kiat Coffee
                            </span>
                            <h1 className={title}>Semua Produk</h1>
                            <p className="mt-4 text-gray-600">
                                Pilih minuman dan makanan favoritmu.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap justify-center gap-2">
                            {(["semua", "makanan", "minuman"] as const).map(
                                (f) => (
                                    <Link
                                        key={f}
                                        href={
                                            f === "semua"
                                                ? "/produk"
                                                : `/produk?kategori=${f}`
                                        }
                                        preserveScroll
                                        aria-current={
                                            kategori === f ? "page" : undefined
                                        }
                                        className={`rounded-full px-5 py-2 text-sm font-semibold capitalize ${kategori === f ? "bg-[#171717] text-white" : "border border-black/10 bg-white hover:bg-[#f6c844]/20"}`}
                                    >
                                        {f}
                                    </Link>
                                ),
                            )}
                        </div>

                        {products.data.length === 0 ? (
                            <div className="mt-12 flex flex-col items-center py-12 text-center">
                                <Coffee size={48} className="text-[#946c0a]" />
                                <p className="mt-4 text-lg font-extrabold">
                                    Produk belum ready
                                </p>
                                <p className="mt-2 text-sm text-gray-600">
                                    Menu kami sedang disiapkan. Cek lagi nanti,
                                    ya!
                                </p>
                            </div>
                        ) : (
                            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {products.data.map((p) => (
                                    <article
                                        key={p.id}
                                        className="relative flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                                    >
                                        <div className="relative">
                                            <ProductImage
                                                product={p}
                                                className="h-56"
                                            />
                                            <ProductBadges product={p} />
                                        </div>
                                        <div className="flex flex-1 flex-col p-6">
                                            <h2 className="line-clamp-1 text-lg font-extrabold">
                                                {p.name}
                                            </h2>
                                            <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-gray-600">
                                                {p.description}
                                            </p>
                                            <div className="mt-auto">
                                                <ProductPrice product={p} />
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setSelected(p)}
                                            aria-label={`Lihat detail ${p.name}`}
                                            className="absolute inset-0 cursor-pointer rounded-3xl focus-visible:ring-2 focus-visible:ring-[#946c0a] focus-visible:ring-inset"
                                        />
                                    </article>
                                ))}
                            </div>
                        )}

                        {products.last_page > 1 && (
                            <nav
                                aria-label="Halaman"
                                className="mt-10 flex items-center justify-center gap-4"
                            >
                                <PageLink url={products.prev_page_url}>
                                    <ChevronLeft size={16} /> Sebelumnya
                                </PageLink>
                                <span className="text-sm text-gray-600">
                                    {products.current_page} /{" "}
                                    {products.last_page}
                                </span>
                                <PageLink url={products.next_page_url}>
                                    Berikutnya <ChevronRight size={16} />
                                </PageLink>
                            </nav>
                        )}
                    </div>
                </main>

                <Footer instagram={instagram} />
            </div>

            <Dialog
                open={selected !== null}
                onOpenChange={(open) => !open && setSelected(null)}
            >
                {selected && (
                    <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-[#171717]">
                        <div className="relative mt-6">
                            <ProductImage
                                product={selected}
                                className="h-64 rounded-2xl"
                            />
                            <ProductBadges product={selected} />
                        </div>
                        <DialogTitle className="text-2xl font-extrabold">
                            {selected.name}
                        </DialogTitle>
                        <DialogDescription className="leading-6 text-gray-600">
                            {selected.description ?? "Belum ada deskripsi."}
                        </DialogDescription>
                        <ProductPrice key={selected.id} product={selected} />
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}
