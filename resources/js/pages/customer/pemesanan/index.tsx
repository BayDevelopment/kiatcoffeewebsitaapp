import { Head, router } from "@inertiajs/react";
import { FormEvent, useState } from "react";
import {
    CartList,
    Choice,
    panel,
    Product,
    rupiah,
    useCart,
} from "@/components/pemesanan/cart";
import MenuGrid from "@/components/pemesanan/menu-grid";
import SuccessDialog from "@/components/pemesanan/success-dialog";
import { announceOrder, unlockSound } from "@/lib/order-alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Pemesanan({
    products,
    customer,
}: {
    products: Product[];
    customer: { name: string; phone?: string | null };
}) {
    const cart = useCart();
    const [success, setSuccess] = useState<number | null>(null);
    const [form, setForm] = useState({
        customer_name: customer.name,
        phone: customer.phone ?? "",
        address: "",
        voucher_code: "",
    });
    const [type, setType] = useState<"dine_in" | "delivery">("dine_in");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);

    const field = (
        name: keyof typeof form,
        label: string,
        required = false,
    ) => (
        <label className="block text-sm font-semibold">
            {label}
            <Input
                className="mt-1 font-normal"
                required={required}
                value={form[name]}
                onChange={(e) => setForm({ ...form, [name]: e.target.value })}
            />
        </label>
    );

    const submit = (e: FormEvent) => {
        e.preventDefault();
        unlockSound();
        const total = cart.total;
        router.post(
            "/customer/pemesanan",
            { ...form, order_type: type, items: cart.payload },
            {
                onStart: () => setBusy(true),
                onFinish: () => setBusy(false),
                onError: setErrors,
                onSuccess: () => {
                    announceOrder(total);
                    setSuccess(total);
                    cart.clear();
                    setErrors({});
                },
            },
        );
    };

    return (
        <>
            <Head title="Pemesanan" />
            <div className="grid items-start gap-6 p-4 lg:grid-cols-[1fr_22rem]">
                <div className="space-y-4">
                    <h1 className="text-2xl">Mau pesan apa?</h1>
                    <MenuGrid products={products} onAdd={cart.add} />
                </div>
                <form
                    onSubmit={submit}
                    className={`${panel} space-y-4 lg:sticky lg:top-4`}
                >
                    <h2 className="text-lg font-bold">Pesananmu</h2>
                    <CartList items={cart.items} change={cart.change} />
                    <Choice
                        value={type}
                        onChange={setType}
                        options={[
                            ["dine_in", "Makan di sini"],
                            ["delivery", "Diantar"],
                        ]}
                    />
                    {field("customer_name", "Nama", true)}
                    {field("phone", "No. HP", type === "delivery")}
                    {type === "delivery" &&
                        field("address", "Alamat antar", true)}
                    {field("voucher_code", "Kode voucher (opsional)")}
                    {Object.values(errors).map((m) => (
                        <p
                            key={m}
                            role="alert"
                            className="text-sm text-red-600"
                        >
                            {m}
                        </p>
                    ))}
                    <p className="flex justify-between font-bold">
                        <span>Subtotal</span>
                        <span>{rupiah(cart.total)}</span>
                    </p>
                    <Button
                        className="w-full"
                        disabled={busy || !cart.items.length}
                    >
                        Buat pesanan
                    </Button>
                </form>
            </div>
            <SuccessDialog total={success} onClose={() => setSuccess(null)} />
        </>
    );
}

Pemesanan.layout = {
    breadcrumbs: [{ title: "Pemesanan", href: "/customer/pemesanan" }],
};
