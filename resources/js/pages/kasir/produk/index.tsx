import { Head, router, useForm } from "@inertiajs/react";
import {
    Coffee,
    PackageOpen,
    Pencil,
    Plus,
    Search,
    Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type Size = "small" | "medium" | "large";

type Product = {
    id: number;
    name: string;
    category: "makanan" | "minuman";
    description: string | null;
    price: number | null;
    image_url?: string | null;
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
const categories = ["semua", "makanan", "minuman"] as const;
const perPage = 10;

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

const rupiah = (n: number) => `Rp${Number(n).toLocaleString("id-ID")}`;
const panel =
    "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";
const badge = "rounded-full px-2.5 py-0.5 text-xs font-semibold";
const label = "mb-1.5 block text-sm font-semibold";

const Required = () => (
    <span aria-hidden="true" className="text-red-600">
        {" "}
        *
    </span>
);

const maxImageSize = 1024 * 1024; // 1 MB

// potong tengah ke rasio 4:3, lebar maksimal 800px, hasil PNG maksimal 1 MB
async function cropImage(file: File): Promise<File> {
    const bitmap = await createImageBitmap(file);
    const ratio = 4 / 3;
    let sourceWidth = bitmap.width;
    let sourceHeight = bitmap.height;

    if (sourceWidth / sourceHeight > ratio) {
        sourceWidth = sourceHeight * ratio;
    } else {
        sourceHeight = sourceWidth / ratio;
    }

    let width = Math.min(800, Math.round(sourceWidth));
    const canvas = document.createElement("canvas");

    // PNG tidak punya pengaturan kualitas, jadi dikecilkan sampai muat
    while (width >= 100) {
        canvas.width = width;
        canvas.height = Math.round(width / ratio);
        canvas
            .getContext("2d")
            ?.drawImage(
                bitmap,
                (bitmap.width - sourceWidth) / 2,
                (bitmap.height - sourceHeight) / 2,
                sourceWidth,
                sourceHeight,
                0,
                0,
                canvas.width,
                canvas.height,
            );

        const blob = await new Promise<Blob | null>((resolve) =>
            canvas.toBlob(resolve, "image/png"),
        );

        if (blob && blob.size <= maxImageSize) {
            return new File([blob], file.name, { type: "image/png" });
        }

        width = Math.round(width * 0.85);
    }

    throw new Error("Gambar tidak bisa diproses.");
}

function priceText(p: Product) {
    if (p.category === "makanan") {
        return p.price === null ? "Belum ada harga" : rupiah(p.price);
    }

    return p.sizes.length === 0
        ? "Belum ada harga"
        : p.sizes.map((s) => `${s.size} ${rupiah(s.price)}`).join(" · ");
}

export default function ProductIndex({ products }: { products: Product[] }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<number | null>(null);
    const [deleting, setDeleting] = useState<Product | null>(null);
    const [search, setSearch] = useState("");
    const [category, setCategory] =
        useState<(typeof categories)[number]>("semua");
    const [page, setPage] = useState(1);
    const form = useForm(empty);
    const errors = form.errors as Record<string, string>;
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [imageError, setImageError] = useState("");
    const [cropping, setCropping] = useState(false);
    const imageRequest = useRef(0); // abaikan hasil crop yang sudah basi

    useEffect(() => {
        if (!form.data.image) {
            setPreview(null);

            return;
        }

        const url = URL.createObjectURL(form.data.image);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [form.data.image]);

    const resetImage = (url: string | null) => {
        imageRequest.current++;
        setCurrentImage(url);
        setImageError("");
        setCropping(false);
    };

    const chooseImage = async (input: HTMLInputElement) => {
        const file = input.files?.[0];
        const request = ++imageRequest.current;
        setImageError("");
        setCropping(false);
        form.setData((data) => ({ ...data, image: null }));

        if (!file) return;

        if (file.type !== "image/png" || file.size > maxImageSize) {
            setImageError(
                file.type !== "image/png"
                    ? "Foto harus berformat PNG."
                    : "Ukuran foto maksimal 1 MB.",
            );
            input.value = "";

            return;
        }

        setCropping(true);

        try {
            const image = await cropImage(file);

            if (request === imageRequest.current) {
                form.setData((data) => ({ ...data, image }));
            }
        } catch {
            if (request === imageRequest.current) {
                setImageError("Gambar rusak atau tidak bisa diproses.");
                input.value = "";
            }
        } finally {
            if (request === imageRequest.current) {
                setCropping(false);
            }
        }
    };

    const filtered = products.filter(
        (p) =>
            (category === "semua" || p.category === category) &&
            p.name.toLowerCase().includes(search.toLowerCase()),
    );
    const lastPage = Math.max(1, Math.ceil(filtered.length / perPage));
    const currentPage = Math.min(page, lastPage);
    const shown = filtered.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage,
    );

    const create = () => {
        setEditing(null);
        resetImage(null);
        form.setData(empty);
        form.clearErrors();
        setOpen(true);
    };

    const edit = (p: Product) => {
        const sizes = { ...empty.sizes };
        p.sizes.forEach((s) => (sizes[s.size] = String(s.price)));
        setEditing(p.id);
        resetImage(p.image_url ?? null);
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
        setOpen(true);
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
            onSuccess: () => setOpen(false),
        });
    };

    const remove = () => {
        if (!deleting) return;

        router.delete(`/kasir/produk/${deleting.id}`, {
            preserveScroll: true,
            onSuccess: () => setDeleting(null),
        });
    };

    return (
        <>
            <Head title="Produk" />
            <div className="flex flex-col gap-4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-extrabold">
                            Produk & ukuran
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {products.length} produk terdaftar
                        </p>
                    </div>
                    <Button onClick={create}>
                        <Plus /> Tambah produk
                    </Button>
                </div>

                <section className={panel}>
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative sm:w-72">
                            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                className="pl-9"
                                placeholder="Cari nama produk..."
                                value={search}
                                onChange={(e) => {
                                    setSearch(e.target.value);
                                    setPage(1);
                                }}
                            />
                        </div>
                        <div className="flex gap-2">
                            {categories.map((c) => (
                                <Button
                                    key={c}
                                    type="button"
                                    size="sm"
                                    variant={
                                        category === c ? "default" : "outline"
                                    }
                                    className="capitalize"
                                    onClick={() => {
                                        setCategory(c);
                                        setPage(1);
                                    }}
                                >
                                    {c}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {shown.length === 0 ? (
                        <div className="flex flex-col items-center py-12 text-center">
                            <span className="flex size-16 items-center justify-center rounded-full bg-[#f6c844]/20 text-[#946c0a] dark:text-[#f6c844]">
                                <PackageOpen className="size-7" />
                            </span>
                            <p className="mt-4 font-bold">
                                {products.length === 0
                                    ? "Belum ada produk"
                                    : "Produk tidak ditemukan"}
                            </p>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {products.length === 0
                                    ? "Klik Tambah produk untuk mulai."
                                    : "Coba kata kunci atau kategori lain."}
                            </p>
                        </div>
                    ) : (
                        <ul className="divide-y">
                            {shown.map((p) => (
                                <li
                                    key={p.id}
                                    className="flex flex-wrap items-center gap-3 py-3"
                                >
                                    {p.image_url ? (
                                        <img
                                            src={p.image_url}
                                            alt=""
                                            className="size-14 rounded-2xl object-cover"
                                        />
                                    ) : (
                                        <div className="flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
                                            <Coffee className="size-6" />
                                        </div>
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="font-semibold">
                                                {p.name}
                                            </p>
                                            <span
                                                className={`${badge} ${p.is_available ? "bg-green-500/15 text-green-700 dark:text-green-400" : "bg-red-500/15 text-red-700 dark:text-red-400"}`}
                                            >
                                                {p.is_available
                                                    ? "Tersedia"
                                                    : "Habis"}
                                            </span>
                                            {p.is_best_seller && (
                                                <span
                                                    className={`${badge} bg-[#f6c844]/25 text-[#946c0a] dark:text-[#f6c844]`}
                                                >
                                                    Best seller
                                                </span>
                                            )}
                                            {p.is_new && (
                                                <span
                                                    className={`${badge} bg-muted`}
                                                >
                                                    Baru
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            <span className="capitalize">
                                                {p.category}
                                            </span>{" "}
                                            · {priceText(p)}
                                        </p>
                                    </div>
                                    <div className="ml-auto flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={() => edit(p)}
                                        >
                                            <Pencil /> Edit
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="destructive"
                                            aria-label={`Hapus ${p.name}`}
                                            onClick={() => setDeleting(p)}
                                        >
                                            <Trash2 />
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {lastPage > 1 && (
                        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                            <Button
                                size="sm"
                                variant="outline"
                                disabled={currentPage === 1}
                                onClick={() => setPage(currentPage - 1)}
                            >
                                Sebelumnya
                            </Button>
                            <span className="text-muted-foreground">
                                {currentPage} / {lastPage}
                            </span>
                            <Button
                                size="sm"
                                variant="outline"
                                disabled={currentPage === lastPage}
                                onClick={() => setPage(currentPage + 1)}
                            >
                                Berikutnya
                            </Button>
                        </div>
                    )}
                </section>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent
                    id={editing ? "modal-edit-produk" : "modal-tambah-produk"}
                    className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-2xl"
                >
                    <DialogTitle className="text-xl font-extrabold">
                        {editing ? "Edit produk" : "Tambah produk"}
                    </DialogTitle>
                    <DialogDescription>
                        {editing
                            ? "Ubah data produk, lalu simpan."
                            : "Isi data produk baru."}
                    </DialogDescription>

                    <p className="text-xs text-muted-foreground">
                        Kolom bertanda <span className="text-red-600">*</span>{" "}
                        wajib diisi.
                    </p>

                    <form
                        id={editing ? "form-edit-produk" : "form-tambah-produk"}
                        onSubmit={submit}
                        className="grid gap-4 sm:grid-cols-2"
                    >
                        <div>
                            <label htmlFor="name" className={label}>
                                Nama produk
                                <Required />
                            </label>
                            <Input
                                id="name"
                                required
                                aria-invalid={!!errors.name}
                                placeholder="Contoh: Kopi Susu Gula Aren"
                                value={form.data.name}
                                onChange={(e) =>
                                    form.setData("name", e.target.value)
                                }
                            />
                            <InputError message={errors.name} />
                        </div>
                        <div>
                            <label htmlFor="category" className={label}>
                                Kategori
                                <Required />
                            </label>
                            <select
                                id="category"
                                className="h-9 w-full rounded-md border bg-background px-3 text-sm"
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
                            <InputError message={errors.category} />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="description" className={label}>
                                Deskripsi
                            </label>
                            <textarea
                                id="description"
                                placeholder="Contoh: Espresso, susu segar, dan gula aren asli"
                                rows={3}
                                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                                value={form.data.description}
                                onChange={(e) =>
                                    form.setData("description", e.target.value)
                                }
                            />
                            <InputError message={errors.description} />
                        </div>

                        {form.data.category === "makanan" ? (
                            <div className="sm:col-span-2">
                                <label htmlFor="price" className={label}>
                                    Harga (Rp)
                                    <Required />
                                </label>
                                <Input
                                    id="price"
                                    required
                                    aria-invalid={!!errors.price}
                                    placeholder="Contoh: 25000"
                                    type="number"
                                    min={0}
                                    value={form.data.price}
                                    onChange={(e) =>
                                        form.setData("price", e.target.value)
                                    }
                                />
                                <p className="mt-1.5 text-xs text-muted-foreground">
                                    Isi angka tanpa titik atau &quot;Rp&quot;.
                                </p>
                                <InputError message={errors.price} />
                            </div>
                        ) : (
                            <div className="sm:col-span-2">
                                <p className={label}>
                                    Harga per ukuran
                                    <Required />
                                    <span className="ml-1 text-xs font-normal text-muted-foreground">
                                        (minimal satu)
                                    </span>
                                </p>
                                <div className="grid grid-cols-3 gap-2">
                                    {sizeNames.map((s) => (
                                        <div key={s}>
                                            <label
                                                htmlFor={s}
                                                className={`${label} capitalize`}
                                            >
                                                {s} (Rp)
                                            </label>
                                            <Input
                                                id={s}
                                                placeholder={
                                                    {
                                                        small: "18000",
                                                        medium: "22000",
                                                        large: "26000",
                                                    }[s]
                                                }
                                                type="number"
                                                min={0}
                                                value={form.data.sizes[s]}
                                                onChange={(e) =>
                                                    form.setData("sizes", {
                                                        ...form.data.sizes,
                                                        [s]: e.target.value,
                                                    })
                                                }
                                            />
                                        </div>
                                    ))}
                                </div>
                                <p className="mt-1.5 text-xs text-muted-foreground">
                                    Isi angka tanpa titik. Kosongkan ukuran yang
                                    tidak dijual.
                                </p>
                                <InputError
                                    message={
                                        Object.entries(errors).find(([key]) =>
                                            key.startsWith("sizes"),
                                        )?.[1]
                                    }
                                />
                            </div>
                        )}

                        <div className="sm:col-span-2">
                            <label htmlFor="image" className={label}>
                                Foto{" "}
                                {editing && "(kosongkan jika tidak diganti)"}
                            </label>
                            {(preview ?? currentImage) && (
                                <img
                                    src={preview ?? currentImage ?? ""}
                                    alt="Pratinjau foto produk"
                                    className="mb-2 aspect-4/3 w-48 rounded-2xl border object-cover"
                                />
                            )}
                            <Input
                                id="image"
                                type="file"
                                accept="image/png"
                                onChange={(e) => chooseImage(e.target)}
                            />
                            <p className="mt-1.5 text-xs text-muted-foreground">
                                {cropping
                                    ? "Memotong gambar..."
                                    : "PNG, maksimal 1 MB. Otomatis dipotong ke rasio 4:3."}
                            </p>
                            <InputError message={imageError || errors.image} />
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm sm:col-span-2">
                            {flags.map(([key, text]) => (
                                <label
                                    key={key}
                                    className="flex items-center gap-2"
                                >
                                    <input
                                        id={key}
                                        type="checkbox"
                                        className="size-4 accent-[#946c0a]"
                                        checked={form.data[key]}
                                        onChange={(e) =>
                                            form.setData(key, e.target.checked)
                                        }
                                    />
                                    {text}
                                </label>
                            ))}
                        </div>

                        <div className="flex justify-end gap-2 sm:col-span-2">
                            <Button
                                type="button"
                                variant="outline"
                                className="rounded-full"
                                onClick={() => setOpen(false)}
                            >
                                Batal
                            </Button>
                            <Button
                                className="rounded-full"
                                disabled={form.processing || cropping}
                            >
                                {editing ? "Simpan" : "Tambah"}
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            <Dialog
                open={deleting !== null}
                onOpenChange={(value) => !value && setDeleting(null)}
            >
                <DialogContent
                    id="modal-hapus-produk"
                    className="rounded-3xl sm:max-w-sm"
                >
                    <DialogTitle>Hapus produk?</DialogTitle>
                    <DialogDescription>
                        {deleting?.name} akan dihapus dan tidak bisa
                        dikembalikan.
                    </DialogDescription>
                    <div className="flex justify-end gap-2">
                        <Button
                            variant="outline"
                            className="rounded-full"
                            onClick={() => setDeleting(null)}
                        >
                            Batal
                        </Button>
                        <Button
                            variant="destructive"
                            className="rounded-full"
                            onClick={remove}
                        >
                            Hapus
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
