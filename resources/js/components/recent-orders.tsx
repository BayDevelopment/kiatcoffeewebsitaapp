export type RecentOrder = {
    id: number;
    code: string;
    customer: string | null;
    cashier: string | null;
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

export default function RecentOrders({ orders }: { orders: RecentOrder[] }) {
    return (
        <section className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
            <h2 className="mb-4 font-semibold">Pesanan terbaru</h2>
            {orders.length === 0 && (
                <p className="text-sm text-muted-foreground">
                    Belum ada pesanan yang dibayar.
                </p>
            )}
            <div className="grid items-start gap-3 md:grid-cols-2 xl:grid-cols-3">
                {orders.map((order) => (
                    <article key={order.id} className="rounded-lg border p-4">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate font-medium">
                                    {order.customer ?? "Tanpa nama"}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    {new Date(order.createdAt).toLocaleString(
                                        "id-ID",
                                        {
                                            dateStyle: "medium",
                                            timeStyle: "short",
                                        },
                                    )}
                                </p>
                            </div>
                            <span className="shrink-0 rounded-md bg-[#946c0a]/15 px-2 py-1 text-xs font-semibold">
                                {order.code}
                            </span>
                        </div>
                        <ul className="my-3 space-y-1 border-y py-3 text-sm">
                            {order.items.map((item) => (
                                <li
                                    key={item.id}
                                    className="flex justify-between gap-3"
                                >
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
                        <div className="flex justify-between text-sm font-semibold">
                            <span>Total</span>
                            <span className="tabular-nums">
                                {rupiah(order.total)}
                            </span>
                        </div>
                        {order.cashier && (
                            <p className="mt-1 text-xs text-muted-foreground">
                                Kasir: {order.cashier}
                            </p>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
