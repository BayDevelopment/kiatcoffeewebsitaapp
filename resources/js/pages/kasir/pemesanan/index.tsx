import { Head, router } from "@inertiajs/react";
import {
    Banknote,
    Bike,
    QrCode,
    ShoppingBag,
    ShoppingCart,
    User,
    Utensils,
    Wallet,
} from "lucide-react";
import { FormEvent, useState } from "react";
import {
    CartList,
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

type OrderType = "dine_in" | "takeaway" | "delivery";

export default function PemesananKasir({ products }: { products: Product[] }) {
    const cart = useCart();
    const [success, setSuccess] = useState<number | null>(null);
    const [name, setName] = useState("");
    const [orderType, setOrderType] = useState<OrderType>("dine_in");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [method, setMethod] = useState<"cash" | "qris">("cash");
    const [paid, setPaid] = useState("");
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [busy, setBusy] = useState(false);
    const change = Number(paid) - cart.total;
    const short = method === "cash" && change < 0;
    const count = cart.items.reduce((n, i) => n + i.quantity, 0);
    const delivery = orderType === "delivery";

    const submit = (e: FormEvent) => {
        e.preventDefault();
        unlockSound();
        const total = cart.total;
        router.post(
            "/kasir/pemesanan",
            {
                customer_name: name,
                order_type: orderType,
                phone: delivery ? phone : null,
                address: delivery ? address : null,
                payment_method: method,
                paid_amount: method === "cash" ? Number(paid) : null,
                items: cart.payload,
            },
            {
                onStart: () => setBusy(true),
                onFinish: () => setBusy(false),
                onError: setErrors,
                onSuccess: () => {
                    announceOrder(total);
                    setSuccess(total);
                    cart.clear();
                    setName("");
                    setOrderType("dine_in");
                    setPhone("");
                    setAddress("");
                    setMethod("cash");
                    setPaid("");
                    setErrors({});
                },
            },
        );
    };

    return (
        <>
            <Head title="Kasir" />
            <div className="grid items-start gap-6 p-4 md:p-6 lg:grid-cols-[1fr_22rem]">
                <div className="space-y-4">
                    <div>
                        <h1 className="text-3xl">Pesanan baru</h1>
                        <p className="text-sm text-muted-foreground">
                            Untuk pembeli yang pesan langsung di kasir.
                        </p>
                    </div>
                    <MenuGrid products={products} onAdd={cart.add} />
                </div>
                <form
                    onSubmit={submit}
                    className={`${panel} space-y-4 lg:sticky lg:top-4 lg:max-h-[calc(100svh-6rem)] lg:overflow-y-auto`}
                >
                    <h2 className="flex items-center gap-2 text-lg font-bold">
                        <ShoppingCart className="size-5" /> Keranjang
                        <span className="ml-auto rounded-full bg-accent px-3 py-0.5 text-sm">
                            {count} item
                        </span>
                    </h2>
                    <div className="relative">
                        <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            required
                            maxLength={100}
                            className="pl-10"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Nama pelanggan"
                            aria-label="Nama pelanggan"
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {(
                            [
                                ["dine_in", "Di tempat", Utensils],
                                ["takeaway", "Bungkus", ShoppingBag],
                                ["delivery", "Delivery", Bike],
                            ] as const
                        ).map(([value, label, Icon]) => (
                            <Button
                                key={value}
                                type="button"
                                size="sm"
                                variant={
                                    orderType === value ? "default" : "outline"
                                }
                                aria-pressed={orderType === value}
                                onClick={() => setOrderType(value)}
                            >
                                <Icon /> {label}
                            </Button>
                        ))}
                    </div>
                    {delivery && (
                        <>
                            <Input
                                type="tel"
                                required
                                maxLength={20}
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="No. HP"
                                aria-label="No. HP"
                            />
                            <Input
                                required
                                maxLength={500}
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Alamat pengantaran"
                                aria-label="Alamat pengantaran"
                            />
                        </>
                    )}
                    <CartList items={cart.items} change={cart.change} />
                    <p className="flex items-baseline justify-between border-t border-dashed pt-3">
                        <span className="text-sm text-muted-foreground">
                            Total
                        </span>
                        <span className="text-2xl font-extrabold tabular-nums">
                            {rupiah(cart.total)}
                        </span>
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {(
                            [
                                ["cash", "Tunai", Banknote],
                                ["qris", "QRIS", QrCode],
                            ] as const
                        ).map(([value, label, Icon]) => (
                            <Button
                                key={value}
                                type="button"
                                variant={
                                    method === value ? "default" : "outline"
                                }
                                aria-pressed={method === value}
                                onClick={() => setMethod(value)}
                            >
                                <Icon /> {label}
                            </Button>
                        ))}
                    </div>
                    {method === "cash" && (
                        <>
                            <Input
                                type="number"
                                min={0}
                                required
                                value={paid}
                                onChange={(e) => setPaid(e.target.value)}
                                placeholder="Uang diterima"
                                aria-label="Uang diterima"
                            />
                            <div className="flex flex-wrap gap-2">
                                {[cart.total, 50000, 100000].map((n, i) => (
                                    <Button
                                        key={i}
                                        type="button"
                                        size="sm"
                                        variant="outline"
                                        disabled={!cart.total || n < cart.total}
                                        onClick={() => setPaid(String(n))}
                                    >
                                        {i === 0 ? "Uang pas" : rupiah(n)}
                                    </Button>
                                ))}
                            </div>
                            <p className="flex justify-between text-sm font-semibold">
                                <span>Kembalian</span>
                                <span>{rupiah(Math.max(change, 0))}</span>
                            </p>
                        </>
                    )}
                    {Object.entries(errors).map(([key, message]) => (
                        <p
                            key={key}
                            role="alert"
                            className="text-sm text-red-600"
                        >
                            {message}
                        </p>
                    ))}
                    <Button
                        size="lg"
                        className="w-full"
                        disabled={busy || !cart.items.length || short}
                    >
                        <Wallet /> Bayar pesanan
                    </Button>
                </form>
            </div>
            <SuccessDialog total={success} onClose={() => setSuccess(null)} />
        </>
    );
}

PemesananKasir.layout = {
    breadcrumbs: [{ title: "Kasir", href: "/kasir/pemesanan" }],
};
