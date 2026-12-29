import {
    CakeSlice,
    Coffee,
    CupSoda,
    Plus,
    Search,
    SearchX,
    Utensils,
    UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { panel, Product, rupiah, Size, sizeLabel } from "./cart";

// ikon cadangan kalau menu belum punya gambar
function iconFor(p: Product) {
    const name = p.name.toLowerCase();
    if (p.category === "minuman") {
        return /kopi|coffee|espresso|latte|americano|cappuccino/.test(name)
            ? Coffee
            : CupSoda;
    }
    return /cake|kue|roti|croissant|donat|dessert|brownies/.test(name)
        ? CakeSlice
        : Utensils;
}

function Picture({ product }: { product: Product }) {
    const [broken, setBroken] = useState(false);
    const Icon = iconFor(product);

    return product.image_url && !broken ? (
        <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            onError={() => setBroken(true)}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
        />
    ) : (
        <div className="grid aspect-[4/3] w-full place-items-center rounded-2xl bg-accent text-[#946c0a]">
            <Icon className="size-12" strokeWidth={1.5} aria-hidden />
        </div>
    );
}

export default function MenuGrid({
    products,
    onAdd,
}: {
    products: Product[];
    onAdd: (p: Product, size: Size | null, price: number) => void;
}) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const categories = [
        ...new Set(products.flatMap((p) => (p.category ? [p.category] : []))),
    ];
    const shown = products.filter(
        (p) =>
            (!category || p.category === category) &&
            p.name.toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <section className="space-y-4">
            <div className="relative">
                <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    className="pl-10"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari menu"
                    aria-label="Cari menu"
                />
            </div>
            {categories.length > 0 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {["", ...categories].map((c) => (
                        <button
                            key={c}
                            type="button"
                            aria-pressed={category === c}
                            onClick={() => setCategory(c)}
                            className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-semibold capitalize ${category === c ? "bg-primary text-primary-foreground" : "hover:bg-accent"}`}
                        >
                            {c || "Semua"}
                        </button>
                    ))}
                </div>
            )}
            {!shown.length && (
                <div
                    className={`${panel} flex flex-col items-center gap-3 py-16 text-center`}
                >
                    <span className="grid size-20 place-items-center rounded-full bg-accent text-[#946c0a]">
                        {products.length ? (
                            <SearchX className="size-10" strokeWidth={1.5} />
                        ) : (
                            <UtensilsCrossed
                                className="size-10"
                                strokeWidth={1.5}
                            />
                        )}
                    </span>
                    <p className="font-semibold">
                        {products.length
                            ? "Menu tidak ditemukan."
                            : "Belum ada menu yang tersedia."}
                    </p>
                </div>
            )}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
                {shown.map((p) => (
                    <article
                        key={p.id}
                        className={`${panel} flex flex-col gap-3 !p-3`}
                    >
                        <Picture product={p} />
                        <h2 className="flex-1 font-bold">{p.name}</h2>
                        <div className="space-y-1.5">
                            {p.prices.map(({ size, price }) => (
                                <button
                                    key={size ?? "satu"}
                                    type="button"
                                    onClick={() => onAdd(p, size, price)}
                                    aria-label={`Tambah ${p.name} ${size ? sizeLabel[size] : ""}`}
                                    className="flex w-full items-center justify-between gap-2 rounded-full border py-1.5 pr-2 pl-3 text-xs font-semibold hover:bg-accent active:scale-95"
                                >
                                    <span>
                                        {size ? `${sizeLabel[size]}, ` : ""}
                                        {rupiah(price)}
                                    </span>
                                    <Plus className="size-4 shrink-0" />
                                </button>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
