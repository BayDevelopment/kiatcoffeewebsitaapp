import { ShoppingBasket } from "lucide-react";
import { useState } from "react";

export type Size = "small" | "medium" | "large";
export type Product = {
    id: number;
    name: string;
    category?: string | null;
    image_url?: string | null;
    prices: { size: Size | null; price: number }[];
};
export type Item = {
    key: string;
    product_id: number;
    name: string;
    size: Size | null;
    price: number;
    quantity: number;
};

export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
export const sizeLabel = { small: "Kecil", medium: "Sedang", large: "Besar" };
export const panel = "rounded-3xl border border-sidebar-border/70 p-5";

export function useCart() {
    const [items, setItems] = useState<Item[]>([]);

    const add = (p: Product, size: Size | null, price: number) => {
        const key = `${p.id}-${size}`;
        setItems((list) =>
            list.some((i) => i.key === key)
                ? list.map((i) =>
                      i.key === key ? { ...i, quantity: i.quantity + 1 } : i,
                  )
                : [
                      ...list,
                      {
                          key,
                          product_id: p.id,
                          name: p.name,
                          size,
                          price,
                          quantity: 1,
                      },
                  ],
        );
    };
    const change = (key: string, by: number) =>
        setItems((list) =>
            list
                .map((i) =>
                    i.key === key ? { ...i, quantity: i.quantity + by } : i,
                )
                .filter((i) => i.quantity > 0),
        );
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const payload = items.map(({ product_id, size, quantity }) => ({
        product_id,
        size,
        quantity,
    }));

    return { items, add, change, total, payload, clear: () => setItems([]) };
}

export function CartList({
    items,
    change,
}: Pick<ReturnType<typeof useCart>, "items" | "change">) {
    if (!items.length) {
        return (
            <div className="flex flex-col items-center gap-2 py-6 text-center">
                <span className="grid size-16 place-items-center rounded-full bg-accent text-[#946c0a]">
                    <ShoppingBasket className="size-8" strokeWidth={1.5} />
                </span>
                <p className="text-sm font-semibold">Keranjang masih kosong</p>
                <p className="text-xs text-muted-foreground">
                    Pilih menu untuk mulai memesan.
                </p>
            </div>
        );
    }
    const btn = "size-8 rounded-full border font-bold hover:bg-accent";

    return (
        <ul className="divide-y">
            {items.map((i) => (
                <li
                    key={i.key}
                    className="flex items-center gap-3 py-3 text-sm"
                >
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{i.name}</p>
                        <p className="text-muted-foreground">
                            {i.size && `${sizeLabel[i.size]}, `}
                            {rupiah(i.price * i.quantity)}
                        </p>
                    </div>
                    <button
                        type="button"
                        className={btn}
                        onClick={() => change(i.key, -1)}
                        aria-label={`Kurangi ${i.name}`}
                    >
                        −
                    </button>
                    <span className="w-5 text-center tabular-nums">
                        {i.quantity}
                    </span>
                    <button
                        type="button"
                        className={btn}
                        onClick={() => change(i.key, 1)}
                        aria-label={`Tambah ${i.name}`}
                    >
                        +
                    </button>
                </li>
            ))}
        </ul>
    );
}

export function Choice<T extends string>({
    value,
    onChange,
    options,
}: {
    value: T;
    onChange: (v: T) => void;
    options: [T, string][];
}) {
    return (
        <div className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
            {options.map(([v, label]) => (
                <button
                    key={v}
                    type="button"
                    aria-pressed={value === v}
                    onClick={() => onChange(v)}
                    className={`rounded-full py-2 text-sm font-semibold ${value === v ? "bg-primary text-primary-foreground" : ""}`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}
