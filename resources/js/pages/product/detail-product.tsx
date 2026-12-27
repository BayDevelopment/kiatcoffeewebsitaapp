import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

type Size = { id: number; size: string; price: number };
type Product = {
    name: string;
    category: 'makanan' | 'minuman';
    description: string | null;
    price: number | null;
    image_url: string | null;
    sizes: Size[];
};

const rupiah = (n: number) => `Rp${n.toLocaleString('id-ID')}`;

export default function DetailProduk({ product }: { product: Product }) {
    const isDrink = product.category === 'minuman';
    const [selected, setSelected] = useState<Size | undefined>(
        product.sizes[0],
    );
    const price = isDrink ? selected?.price : product.price;

    return (
        <>
            <Head title={`${product.name} - Kiat Coffee`} />
            <main className="relative min-h-screen overflow-hidden bg-[#fffefa] px-5 py-12 text-[#171717]">
                <div
                    aria-hidden="true"
                    className="blob pointer-events-none absolute top-20 -left-32 h-96 w-96 bg-[#f6c844]/25 blur-3xl"
                />
                <div className="relative mx-auto max-w-5xl">
                    <Link
                        href="/produk"
                        className="text-sm font-semibold text-gray-600"
                    >
                        Kembali ke semua produk
                    </Link>

                    <div className="mt-8 grid items-center gap-10 md:grid-cols-2">
                        {product.image_url ? (
                            <img
                                src={product.image_url}
                                alt={product.name}
                                className="aspect-square w-full rounded-3xl object-cover"
                            />
                        ) : (
                            <div className="flex aspect-square items-center justify-center rounded-3xl bg-[#f5f1e7] text-gray-500">
                                Belum ada foto
                            </div>
                        )}

                        <div>
                            <p className="text-sm font-semibold text-gray-500 capitalize">
                                {product.category}
                            </p>
                            <h1 className="mt-2 text-4xl font-extrabold">
                                {product.name}
                            </h1>
                            <p className="mt-4 leading-8 text-gray-600">
                                {product.description}
                            </p>

                            {isDrink && (
                                <fieldset className="mt-6">
                                    <legend className="mb-3 text-sm font-bold">
                                        Pilih ukuran
                                    </legend>
                                    <div className="flex gap-3">
                                        {product.sizes.map((s) => (
                                            <button
                                                key={s.id}
                                                onClick={() => setSelected(s)}
                                                aria-pressed={
                                                    selected?.id === s.id
                                                }
                                                className={`rounded-2xl border-2 px-5 py-3 text-sm font-semibold capitalize ${selected?.id === s.id ? 'border-[#171717] bg-[#f6c844]' : 'border-black/10'}`}
                                            >
                                                {s.size}
                                            </button>
                                        ))}
                                    </div>
                                </fieldset>
                            )}

                            <p className="mt-8 text-3xl font-extrabold">
                                {price != null
                                    ? rupiah(price)
                                    : 'Harga belum tersedia'}
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
