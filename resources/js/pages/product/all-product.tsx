import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, ChevronLeft, ChevronRight, Coffee } from "lucide-react";
import { useState } from "react";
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
};

const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

function priceLabel(p: Product) {
    if (p.category === "makanan") {
        return p.price != null ? rupiah(p.price) : "Harga belum tersedia";
    }

    if (p.sizes.length === 0) return "Harga belum tersedia";

    return rupiah(p.sizes[0].price);
}

function ProductImage({
    product,
    className,
}: {
    product: Product;
    className: string;
}) {
    return product.image_url ? (
        <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className={`${className} w-full object-cover`}
        />
    ) : (
        <div
            className={`${className} flex items-center justify-center bg-[#f5f1e7]`}
        >
            <Coffee size={40} className="text-[#946c0a]" />
        </div>
    );
}

function ProductPrice({ product }: { product: Product }) {
    return product.category === "minuman" && product.sizes.length > 0 ? (
        <ul className="mt-4 space-y-1 text-sm">
            {product.sizes.map((size) => (
                <li key={size.size} className="flex justify-between">
                    <span className="capitalize">{size.size}</span>
                    <span className="font-semibold text-[#946c0a]">
                        {rupiah(size.price)}
                    </span>
                </li>
            ))}
        </ul>
    ) : (
        <p className="mt-4 text-sm font-semibold text-[#946c0a]">
            {priceLabel(product)}
        </p>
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

export default function AllProduk({ products, kategori }: Props) {
    const [selected, setSelected] = useState<Product | null>(null);

    return (
        <>
            <Head title="Semua Produk - Kiat Coffee" />

            <main className="relative min-h-screen overflow-hidden bg-[#fffefa] px-5 py-12 text-[#171717]">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-32 h-96 w-96 rounded-full bg-[#f6c844]/25 blur-3xl"
                />

                <div className="relative mx-auto max-w-6xl">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-5 py-3 text-sm font-semibold text-white"
                    >
                        <ArrowLeft size={16} /> Kembali
                    </Link>

                    <h1 className="mt-8 text-4xl font-extrabold">
                        Semua Produk
                    </h1>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {(["semua", "makanan", "minuman"] as const).map((f) => (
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
                                className={`rounded-full px-5 py-2 text-sm font-semibold capitalize ${kategori === f ? "bg-[#171717] text-white" : "bg-[#f5f1e7]"}`}
                            >
                                {f}
                            </Link>
                        ))}
                    </div>

                    {products.data.length === 0 ? (
                        <div className="mt-12 flex flex-col items-center py-12 text-center">
                            <Coffee size={48} className="text-[#946c0a]" />
                            <p className="mt-4 text-lg font-extrabold">
                                Produk belum ready
                            </p>
                            <p className="mt-2 text-sm text-gray-600">
                                Menu kami sedang disiapkan. Cek lagi nanti, ya!
                            </p>
                        </div>
                    ) : (
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {products.data.map((p) => (
                                <article
                                    key={p.id}
                                    className="relative overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-md"
                                >
                                    <ProductImage
                                        product={p}
                                        className="h-56"
                                    />
                                    <div className="p-5">
                                        <h2 className="text-lg font-bold">
                                            {p.name}
                                        </h2>
                                        {p.description && (
                                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                                                {p.description}
                                            </p>
                                        )}
                                        <ProductPrice product={p} />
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
                                {products.current_page} / {products.last_page}
                            </span>
                            <PageLink url={products.next_page_url}>
                                Berikutnya <ChevronRight size={16} />
                            </PageLink>
                        </nav>
                    )}
                </div>
            </main>

            <Dialog
                open={selected !== null}
                onOpenChange={(open) => !open && setSelected(null)}
            >
                {selected && (
                    <DialogContent className="max-h-[90vh] overflow-y-auto bg-white text-[#171717]">
                        <ProductImage
                            product={selected}
                            className="mt-6 h-64 rounded-2xl"
                        />
                        <DialogTitle className="text-2xl font-extrabold">
                            {selected.name}
                        </DialogTitle>
                        <DialogDescription className="leading-6 text-gray-600">
                            {selected.description ?? "Belum ada deskripsi."}
                        </DialogDescription>
                        <ProductPrice product={selected} />
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}
