import { Head, router, useForm } from "@inertiajs/react";
import { useState } from "react";
import type { FormEvent } from "react";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Size = "small" | "medium" | "large";

type Product = {
    id: number;
    name: string;
    category: "makanan" | "minuman";
    description: string | null;
    price: number | null;
    is_available: boolean;
    is_best_seller: boolean;
    is_new: boolean;
    sizes: { size: Size; price: number }[];
};

const sizeNames: Size[] = ["small", "medium", "large"];
const flags = [
    ["is_available", "Tersedia"],
    ["is_best_seller", "Best seller"],
    ["is_new", "Baru"],
] as const;

const empty = {
    name: "",
    category: "minuman" as Product["category"],
    description: "",
    price: "",
    sizes: { small: "", medium: "", large: "" },
    image: null as File | null,
    is_available: true,
    is_best_seller: false,
    is_new: false,
};

const rupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;
const panel =
    "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";

export default function ProductIndex({ products }: { products: Product[] }) {
    const [editing, setEditing] = useState<number | null>(null);
    const [search, setSearch] = useState("");
    const [formKey, setFormKey] = useState(0);
    const form = useForm(empty);
    const errors = form.errors as Record<string, string>;

    const reset = () => {
        setEditing(null);
        setFormKey((k) => k + 1); // kosongkan input file
        form.setData(empty);
        form.clearErrors();
    };

    const edit = (p: Product) => {
        const sizes = { ...empty.sizes };
        p.sizes.forEach((s) => (sizes[s.size] = String(s.price)));
        setEditing(p.id);
        setFormKey((k) => k + 1);
        form.clearErrors();
        form.setData({
            name: p.name,
            category: p.category,
            description: p.description ?? "",
            price: p.price === null ? "" : String(p.price),
            sizes,
            image: null,
            is_available: p.is_available,
            is_best_seller: p.is_best_seller,
            is_new: p.is_new,
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const submit = (e: FormEvent) => {
        e.preventDefault();
        // upload file harus lewat POST, jadi update memakai _method
        // controller meminta sizes berupa [{ size, price }]
        form.transform((data) => ({
            ...data,
            sizes: sizeNames
                .filter((size) => data.sizes[size] !== "")
                .map((size) => ({ size, price: data.sizes[size] })),
            ...(editing ? { _method: "put" } : {}),
        }));
        form.post(editing ? `/kasir/produk/${editing}` : "/kasir/produk", {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: reset,
        });
    };

    const remove = (p: Product) => {
        if (confirm(`Hapus ${p.name}?`)) {
            router.delete(`/kasir/produk/${p.id}`, {
                preserveScroll: true,
                onSuccess: reset,
            });
        }
    };

    return (
        <>
            <Head title="Produk" />
            <div className="flex flex-col gap-4 p-4">
                <form
                    key={formKey}
                    onSubmit={submit}
                    className={`${panel} grid gap-3 md:grid-cols-2`}
                >
                    <h1 className="text-xl font-semibold md:col-span-2">
                        {editing ? "Edit produk" : "Tambah produk"}
                    </h1>
                    <div>
                        <Input
                            placeholder="Nama produk"
                            value={form.data.name}
                            onChange={(e) =>
                                form.setData("name", e.target.value)
                            }
                        />
                        <InputError message={errors.name} />
                    </div>
                    <select
                        className="rounded-md border bg-background px-3 py-2 text-sm"
                        value={form.data.category}
                        onChange={(e) =>
                            form.setData(
                                "category",
                                e.target.value as Product["category"],
                            )
                        }
                    >
                        <option value="minuman">Minuman</option>
                        <option value="makanan">Makanan</option>
                    </select>
                    <Input
                        className="md:col-span-2"
                        placeholder="Deskripsi"
                        value={form.data.description}
                        onChange={(e) =>
                            form.setData("description", e.target.value)
                        }
                    />

                    {form.data.category === "makanan" ? (
                        <div>
                            <Input
                                type="number"
                                min={0}
                                placeholder="Harga"
                                value={form.data.price}
                                onChange={(e) =>
                                    form.setData("price", e.target.value)
                                }
                            />
                            <InputError message={errors.price} />
                        </div>
                    ) : (
                        <div>
                            <div className="flex gap-2">
                                {sizeNames.map((s) => (
                                    <Input
                                        key={s}
                                        type="number"
                                        min={0}
                                        placeholder={`Harga ${s}`}
                                        value={form.data.sizes[s]}
                                        onChange={(e) =>
                                            form.setData("sizes", {
                                                ...form.data.sizes,
                                                [s]: e.target.value,
                                            })
                                        }
                                    />
                                ))}
                            </div>
                            <InputError
                                message={
                                    Object.entries(errors).find(([key]) =>
                                        key.startsWith("sizes"),
                                    )?.[1]
                                }
                            />
                        </div>
                    )}

                    <div>
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                form.setData(
                                    "image",
                                    e.target.files?.[0] ?? null,
                                )
                            }
                        />
                        <InputError message={errors.image} />
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm md:col-span-2">
                        {flags.map(([key, label]) => (
                            <label
                                key={key}
                                className="flex items-center gap-2"
                            >
                                <input
                                    type="checkbox"
                                    checked={form.data[key]}
                                    onChange={(e) =>
                                        form.setData(key, e.target.checked)
                                    }
                                />
                                {label}
                            </label>
                        ))}
                    </div>

                    <div className="flex gap-2 md:col-span-2">
                        <Button disabled={form.processing}>
                            {editing ? "Simpan" : "Tambah"}
                        </Button>
                        {editing && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={reset}
                            >
                                Batal
                            </Button>
                        )}
                    </div>
                </form>

                <section className={panel}>
                    <Input
                        className="mb-3"
                        placeholder="Cari produk"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="divide-y">
                        {products
                            .filter((p) =>
                                p.name
                                    .toLowerCase()
                                    .includes(search.toLowerCase()),
                            )
                            .map((p) => (
                                <div
                                    key={p.id}
                                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                                >
                                    <div>
                                        <p className="font-medium">{p.name}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {p.category} ·{" "}
                                            {p.category === "makanan"
                                                ? rupiah(p.price ?? 0)
                                                : p.sizes
                                                      .map(
                                                          (s) =>
                                                              `${s.size} ${rupiah(s.price)}`,
                                                      )
                                                      .join(", ")}
                                            {!p.is_available && " · habis"}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => edit(p)}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            onClick={() => remove(p)}
                                        >
                                            Hapus
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        {products.length === 0 && (
                            <p className="text-sm text-muted-foreground">
                                Belum ada produk.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}
