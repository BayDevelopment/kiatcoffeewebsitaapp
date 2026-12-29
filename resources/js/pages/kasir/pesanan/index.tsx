import { Head, Link, router } from "@inertiajs/react";
import {
    Banknote,
    Bike,
    CheckCheck,
    ChevronLeft,
    ChevronRight,
    CircleCheck,
    CircleX,
    Clock,
    Coffee,
    MapPin,
    QrCode,
    Printer,
    PackageOpen,
    ReceiptText,
    Search,
    SearchX,
    ShoppingBag,
    Wallet,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { panel, rupiah, Size, sizeLabel } from "@/components/pemesanan/cart";
import { printReceipt } from "@/lib/struk";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type Status = "pending" | "paid" | "completed" | "cancelled";
type Order = {
    id: number;
    code: string;
    customer_name: string;
    phone: string | null;
    order_type: "dine_in" | "takeaway" | "delivery";
    address: string | null;
    status: Status;
    total: number;
    discount: number;
    payment_method: "cash" | "qris" | null;
    paid_amount: number | null;
    change_amount: number | null;
    created_at: string;
    items: {
        id: number;
        product_name: string;
        size: Size | null;
        quantity: number;
        subtotal: number;
    }[];
};

const statuses = {
    pending: {
        label: "Belum dibayar",
        icon: Clock,
        tone: "bg-amber-100 text-amber-900",
    },
    paid: {
        label: "Sudah dibayar",
        icon: CircleCheck,
        tone: "bg-sky-100 text-sky-900",
    },
    completed: {
        label: "Selesai",
        icon: CheckCheck,
        tone: "bg-emerald-100 text-emerald-900",
    },
    cancelled: {
        label: "Dibatalkan",
        icon: CircleX,
        tone: "bg-red-100 text-red-900",
    },
};

const orderTypes = {
    dine_in: { label: "Makan di sini", icon: Coffee },
    takeaway: { label: "Bawa pulang", icon: ShoppingBag },
    delivery: { label: "Diantar", icon: Bike },
};

function OrderCard({ order }: { order: Order }) {
    const [method, setMethod] = useState<"cash" | "qris">("cash");
    const [paid, setPaid] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const change = Number(paid) - order.total;
    const status = statuses[order.status];
    const delivery = order.order_type === "delivery";
    const type = orderTypes[order.order_type];
    const TypeIcon = type.icon;
    // uang pas dan pecahan umum di atas total
    const quick = [
        ...new Set([
            order.total,
            ...[20000, 50000, 100000].map(
                (n) => Math.ceil(order.total / n) * n,
            ),
        ]),
    ];
    const url = `/kasir/orders/${order.id}`;
    const options = {
        preserveScroll: true,
        onStart: () => {
            setBusy(true);
            setError("");
        },
        onFinish: () => setBusy(false),
        onError: (e: Record<string, string>) =>
            setError(Object.values(e).join(" ")),
    };

    const pay = (e: FormEvent) => {
        e.preventDefault();
        router.post(
            `${url}/pay`,
            {
                payment_method: method,
                paid_amount: method === "cash" ? Number(paid) : null,
            },
            options,
        );
    };

    const time = new Date(order.created_at).toLocaleString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
    });
    const count = order.items.reduce((n, i) => n + i.quantity, 0);
    const badge = (
        <span
            className={`flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${status.tone}`}
        >
            <status.icon className="size-3.5" /> {status.label}
        </span>
    );
    const row = (label: string, value: string) => (
        <p className="flex justify-between text-sm">
            <span className="text-muted-foreground">{label}</span>
            <span className="tabular-nums">{value}</span>
        </p>
    );

    return (
        <article className={`${panel} space-y-4`}>
            <header className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent text-accent-foreground">
                    <TypeIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                    <h2 className="truncate font-bold">
                        {order.customer_name}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        {order.code}, {time}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        {type.label}, {count} item
                    </p>
                </div>
            </header>
            {badge}
            <p className="text-2xl font-extrabold tabular-nums">
                {rupiah(order.total)}
            </p>
            <Dialog>
                <DialogTrigger asChild>
                    <Button
                        className="w-full"
                        variant={
                            order.status === "pending" ? "default" : "outline"
                        }
                    >
                        <ReceiptText />{" "}
                        {order.status === "pending"
                            ? "Detail dan bayar"
                            : "Lihat detail"}
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>{order.customer_name}</DialogTitle>
                        <DialogDescription>
                            {order.code}, {time}, {type.label.toLowerCase()}
                        </DialogDescription>
                    </DialogHeader>
                    {badge}
                    {delivery && (
                        <p className="flex gap-2 rounded-2xl bg-muted p-3 text-sm">
                            <MapPin className="mt-0.5 size-4 shrink-0" />{" "}
                            {order.address} ({order.phone})
                        </p>
                    )}

                    <ul className="space-y-2 border-y border-dashed py-3 text-sm">
                        {order.items.map((i) => (
                            <li key={i.id} className="flex gap-3">
                                <span className="w-7 font-bold tabular-nums">
                                    {i.quantity}×
                                </span>
                                <span className="flex-1">
                                    {i.product_name}
                                    {i.size && `, ${sizeLabel[i.size]}`}
                                </span>
                                <span className="tabular-nums">
                                    {rupiah(i.subtotal)}
                                </span>
                            </li>
                        ))}
                    </ul>

                    {order.discount > 0 &&
                        row("Diskon", "−" + rupiah(order.discount))}
                    <p className="flex items-baseline justify-between">
                        <span className="text-sm text-muted-foreground">
                            Total
                        </span>
                        <span className="text-2xl font-extrabold tabular-nums">
                            {rupiah(order.total)}
                        </span>
                    </p>
                    {order.payment_method && (
                        <div className="space-y-1 rounded-2xl bg-muted p-3">
                            {row(
                                "Metode",
                                order.payment_method === "cash"
                                    ? "Tunai"
                                    : "QRIS",
                            )}
                            {order.paid_amount !== null &&
                                row("Uang diterima", rupiah(order.paid_amount))}
                            {order.change_amount !== null &&
                                row("Kembalian", rupiah(order.change_amount))}
                        </div>
                    )}
                    {error && (
                        <p role="alert" className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {order.status === "pending" && (
                        <form onSubmit={pay} className="space-y-3">
                            <div className="grid grid-cols-2 gap-2">
                                {(
                                    [
                                        ["cash", "Tunai", Banknote],
                                        ["qris", "QRIS", QrCode],
                                    ] as const
                                ).map(([value, label, Icon]) => (
                                    <Button
                                        size="lg"
                                        key={value}
                                        type="button"
                                        variant={
                                            method === value
                                                ? "default"
                                                : "outline"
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
                                        className="rounded-full"
                                        type="number"
                                        min={order.total}
                                        required
                                        value={paid}
                                        onChange={(e) =>
                                            setPaid(e.target.value)
                                        }
                                        placeholder="Uang diterima"
                                        aria-label="Uang diterima"
                                    />
                                    <div className="flex flex-wrap gap-2">
                                        {quick.map((n) => (
                                            <button
                                                key={n}
                                                type="button"
                                                onClick={() =>
                                                    setPaid(String(n))
                                                }
                                                className="rounded-full border px-3 py-1 text-xs font-semibold hover:bg-accent"
                                            >
                                                {n === order.total
                                                    ? "Uang pas"
                                                    : rupiah(n)}
                                            </button>
                                        ))}
                                    </div>
                                    <p className="flex justify-between text-sm font-semibold">
                                        <span>Kembalian</span>
                                        <span>
                                            {rupiah(Math.max(change, 0))}
                                        </span>
                                    </p>
                                </>
                            )}
                            <Button
                                size="lg"
                                className="w-full rounded-full"
                                disabled={
                                    busy || (method === "cash" && change < 0)
                                }
                            >
                                <Wallet /> Bayar pesanan
                            </Button>
                            {confirming ? (
                                <div className="space-y-2 rounded-2xl bg-red-50 p-3 text-center">
                                    <p className="text-sm font-semibold text-red-900">
                                        Batalkan pesanan {order.code}?
                                    </p>
                                    <div className="grid grid-cols-2 gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="rounded-full"
                                            onClick={() => setConfirming(false)}
                                        >
                                            Tidak
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            className="rounded-full"
                                            disabled={busy}
                                            onClick={() =>
                                                router.patch(
                                                    `${url}/cancel`,
                                                    {},
                                                    options,
                                                )
                                            }
                                        >
                                            Ya, batalkan
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <Button
                                    size="lg"
                                    type="button"
                                    variant="ghost"
                                    className="w-full rounded-full text-red-600"
                                    onClick={() => setConfirming(true)}
                                >
                                    <CircleX /> Batalkan pesanan
                                </Button>
                            )}
                        </form>
                    )}
                    {(order.status === "paid" ||
                        order.status === "completed") && (
                        <Button
                            size="lg"
                            variant="outline"
                            className="w-full rounded-full"
                            onClick={() => {
                                setError("");
                                printReceipt(order).catch((e: Error) =>
                                    setError(e.message),
                                );
                            }}
                        >
                            <Printer /> Cetak struk
                        </Button>
                    )}
                    {order.status === "paid" && (
                        <Button
                            size="lg"
                            className="w-full rounded-full"
                            disabled={busy}
                            onClick={() =>
                                router.patch(`${url}/complete`, {}, options)
                            }
                        >
                            <CheckCheck /> Selesaikan pesanan
                        </Button>
                    )}
                </DialogContent>
            </Dialog>
        </article>
    );
}

export default function Orders({
    orders,
}: {
    orders: {
        data: Order[];
        prev_page_url: string | null;
        next_page_url: string | null;
    };
}) {
    const [filter, setFilter] = useState<Status | "all">("all");
    const [search, setSearch] = useState("");
    const shown = orders.data.filter(
        (o) =>
            (filter === "all" || o.status === filter) &&
            `${o.customer_name} ${o.code}`
                .toLowerCase()
                .includes(search.toLowerCase()),
    );
    const tabs = [
        ["all", "Semua"],
        ...Object.entries(statuses).map(([k, v]) => [k, v.label]),
    ] as [Status | "all", string][];
    const count = (s: Status | "all") =>
        orders.data.filter((o) => s === "all" || o.status === s).length;
    const EmptyIcon = search
        ? SearchX
        : filter === "all"
          ? PackageOpen
          : statuses[filter].icon;
    const emptyText = search
        ? `Tidak ada hasil untuk "${search}".`
        : filter === "all"
          ? "Belum ada pesanan masuk."
          : `Tidak ada pesanan ${statuses[filter].label.toLowerCase()}.`;

    return (
        <>
            <Head title="Daftar pesanan" />
            <div className="space-y-5 p-4 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl">Daftar pesanan</h1>
                        <p className="text-sm text-muted-foreground">
                            Terima pembayaran dan selesaikan pesanan.
                        </p>
                    </div>
                    <div className="relative w-full sm:w-72">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            className="pl-10"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Cari nama atau kode"
                            aria-label="Cari nama atau kode"
                        />
                    </div>
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    {tabs.map(([value, label]) => (
                        <Button
                            key={value}
                            variant={filter === value ? "default" : "outline"}
                            size="sm"
                            aria-pressed={filter === value}
                            onClick={() => setFilter(value)}
                        >
                            {label}{" "}
                            <span className="tabular-nums opacity-70">
                                {count(value)}
                            </span>
                        </Button>
                    ))}
                </div>

                {!shown.length && (
                    <div
                        className={`${panel} flex flex-col items-center gap-3 py-16 text-center`}
                    >
                        <span className="grid size-20 place-items-center rounded-full bg-accent text-[#946c0a]">
                            <EmptyIcon className="size-10" strokeWidth={1.5} />
                        </span>
                        <p className="font-semibold">{emptyText}</p>
                    </div>
                )}
                <div className="grid items-start gap-4 md:grid-cols-2 2xl:grid-cols-3">
                    {shown.map((o) => (
                        <OrderCard key={o.id} order={o} />
                    ))}
                </div>

                <nav className="flex justify-end gap-2 text-sm font-semibold">
                    {orders.prev_page_url && (
                        <Link
                            href={orders.prev_page_url}
                            className="flex items-center gap-1 rounded-full border px-4 py-2 hover:bg-accent"
                        >
                            <ChevronLeft className="size-4" /> Sebelumnya
                        </Link>
                    )}
                    {orders.next_page_url && (
                        <Link
                            href={orders.next_page_url}
                            className="flex items-center gap-1 rounded-full border px-4 py-2 hover:bg-accent"
                        >
                            Berikutnya <ChevronRight className="size-4" />
                        </Link>
                    )}
                </nav>
            </div>
        </>
    );
}

Orders.layout = {
    breadcrumbs: [{ title: "Daftar pesanan", href: "/kasir/orders" }],
};
