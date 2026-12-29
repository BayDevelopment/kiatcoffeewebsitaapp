export type LastOrder = {
    code: string;
    status: "pending" | "paid" | "completed" | "cancelled";
    orderType: "dine_in" | "delivery";
    total: number;
    createdAt: string;
    items: {
        id: number;
        name: string;
        size: string | null;
        quantity: number;
        subtotal: number;
    }[];
};

const rupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);

function message(order: LastOrder) {
    if (order.status === "pending") {
        return order.orderType === "delivery"
            ? "Belum dibayar. Konfirmasi pesanan dan pembayaran lewat WhatsApp toko."
            : "Belum dibayar. Segera datang ke lokasi, tunjukkan kode ini ke kasir, lalu lakukan pembayaran.";
    }

    return {
        paid: "Pembayaran diterima. Pesanan kamu sedang diproses.",
        completed: "Pesanan selesai. Terima kasih sudah mampir!",
        cancelled: "Pesanan ini dibatalkan.",
    }[order.status];
}

export default function LastOrderCard({
    order,
    storePhone,
}: {
    order: LastOrder | null;
    storePhone: string | null;
}) {
    const panel =
        "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";

    if (!order) {
        return (
            <section className={panel}>
                <h2 className="font-semibold">Pesanan terakhir</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                    Kamu belum pernah memesan. Coba menu favorit di bawah.
                </p>
            </section>
        );
    }

    const pending = order.status === "pending";
    const whatsapp =
        pending && order.orderType === "delivery" && storePhone
            ? `https://wa.me/${storePhone.replace(/\D/g, "").replace(/^0/, "62")}?text=${encodeURIComponent(`Halo, saya mau konfirmasi pesanan ${order.code}`)}`
            : null;

    return (
        <section
            className={`${panel} ${pending ? "border-[#946c0a] bg-[#946c0a]/10 dark:border-[#946c0a]" : ""}`}
        >
            <h2 className="font-semibold">Pesanan terakhir</h2>
            <p className="mt-2 text-3xl font-bold tracking-wider">
                {order.code}
            </p>
            <p className="mt-1 text-sm">{message(order)}</p>
            <p className="mt-1 text-xs text-muted-foreground">
                {new Date(order.createdAt).toLocaleString("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short",
                })}
            </p>

            <ul className="my-3 space-y-1 border-y py-3 text-sm">
                {order.items.map((item) => (
                    <li key={item.id} className="flex justify-between gap-3">
                        <span>
                            {item.quantity}× {item.name}
                            {item.size && ` (${item.size})`}
                        </span>
                        <span className="shrink-0 tabular-nums">
                            {rupiah(item.subtotal)}
                        </span>
                    </li>
                ))}
            </ul>

            <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span className="tabular-nums">{rupiah(order.total)}</span>
            </div>

            {whatsapp && (
                <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-block rounded-md bg-[#946c0a] px-4 py-2 text-sm font-semibold text-white"
                >
                    Hubungi toko
                </a>
            )}
        </section>
    );
}
