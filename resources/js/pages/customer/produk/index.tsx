import { Head, Link, router } from "@inertiajs/react";
import { Coffee } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { index as produkIndex } from "@/routes/customer/produk";

type Kategori = "semua" | "makanan" | "minuman";

type Product = {
    id: number;
    name: string;
    category: "makanan" | "minuman";
    description: string | null;
    price: number | null;
    image_url: string | null;
    is_best_seller: boolean;
    is_new: boolean;
    sizes: { size: "small" | "medium" | "large"; price: number }[];
};

type Props = {
    products: {
        data: Product[];
        current_page: number;
        last_page: number;
        total: number;
        prev_page_url: string | null;
        next_page_url: string | null;
    };
    kategori: Kategori;
    cari: string;
};

const rupiah = (n: number) => `Rp${Number(n).toLocaleString("id-ID")}`;
const panel =
    "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";

function priceText(p: Product) {
    if (p.category === "makanan") {
        return p.price === null ? "Harga belum tersedia" : rupiah(p.price);
    }

    return p.sizes.length === 0
        ? "Harga belum tersedia"
        : p.sizes.map((s) => `${s.size} ${rupiah(s.price)}`).join(", ");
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
            className={`${className} rounded-lg object-cover`}
        />
    ) : (
        <div
            className={`${className} flex items-center justify-center rounded-lg bg-muted`}
        >
            <Coffee className="text-muted-foreground" />
        </div>
    );
}

export default function CustomerProduk({ products, kategori, cari }: Props) {
    const [search, setSearch] = useState(cari);
    const [selected, setSelected] = useState<Product | null>(null);

    // pencarian dan filter dikerjakan server, supaya mencakup semua halaman
    const filter = (nextKategori: Kategori) => {
        router.get(
            produkIndex.url(),
            {
                ...(nextKategori !== "semua" ? { kategori: nextKategori } : {}),
                ...(search.trim() ? { cari: search.trim() } : {}),
            },
            { preserveState: true, preserveScroll: true },
        );
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        filter(kategori);
    };

    return (
        <>
            <Head title="Menu" />
            <div className="flex flex-col gap-4 p-4">
                <section className={`${panel} flex flex-col gap-3`}>
                    <h1 className="text-xl font-semibold">Menu</h1>
                    <form onSubmit={submit} className="flex gap-2">
                        <Input
                            placeholder="Cari produk"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Button>Cari</Button>
                    </form>
                    <div className="flex flex-wrap gap-2">
                        {(["semua", "makanan", "minuman"] as const).map((k) => (
                            <Button
                                key={k}
                                type="button"
                                size="sm"
                                variant={kategori === k ? "default" : "outline"}
                                className="capitalize"
                                onClick={() => filter(k)}
                            >
                                {k}
                            </Button>
                        ))}
                    </div>
                </section>

                <section className={panel}>
                    <div className="divide-y">
                        {products.data.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setSelected(p)}
                                className="flex w-full cursor-pointer items-center gap-3 py-3 text-left hover:bg-muted/50"
                            >
                                <ProductImage
                                    product={p}
                                    className="size-16 shrink-0"
                                />
                                <div>
                                    <p className="font-medium">{p.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {p.category} · {priceText(p)}
                                        {p.is_best_seller && " · best seller"}
                                        {p.is_new && " · baru"}
                                    </p>
                                </div>
                            </button>
                        ))}
                        {products.data.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                Produk tidak ditemukan.
                            </p>
                        )}
                    </div>

                    {products.last_page > 1 && (
                        <nav
                            aria-label="Halaman"
                            className="mt-4 flex items-center justify-between gap-3 text-sm"
                        >
                            {products.prev_page_url ? (
                                <Button asChild size="sm" variant="outline">
                                    <Link href={products.prev_page_url}>
                                        Sebelumnya
                                    </Link>
                                </Button>
                            ) : (
                                <Button size="sm" variant="outline" disabled>
                                    Sebelumnya
                                </Button>
                            )}
                            <span className="text-muted-foreground">
                                {products.current_page} / {products.last_page} (
                                {products.total} produk)
                            </span>
                            {products.next_page_url ? (
                                <Button asChild size="sm" variant="outline">
                                    <Link href={products.next_page_url}>
                                        Berikutnya
                                    </Link>
                                </Button>
                            ) : (
                                <Button size="sm" variant="outline" disabled>
                                    Berikutnya
                                </Button>
                            )}
                        </nav>
                    )}
                </section>
            </div>

            <Dialog
                open={selected !== null}
                onOpenChange={(open) => !open && setSelected(null)}
            >
                {selected && (
                    <DialogContent className="max-h-[90vh] overflow-y-auto">
                        <ProductImage
                            product={selected}
                            className="mt-6 h-64 w-full"
                        />
                        <DialogTitle>{selected.name}</DialogTitle>
                        <DialogDescription>
                            {selected.description ?? "Belum ada deskripsi."}
                        </DialogDescription>
                        <p className="font-medium">{priceText(selected)}</p>
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}
