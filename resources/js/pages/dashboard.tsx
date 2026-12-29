import { Head, Link } from "@inertiajs/react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";
import LastOrderCard, { type LastOrder } from "@/components/last-order";
import RecentOrders, { type RecentOrder } from "@/components/recent-orders";
import { dashboard } from "@/routes";

type Product = {
    id: number;
    name: string;
    slug: string;
    category: string;
    price: number | string | null;
    image: string | null;
};

type Props = {
    isStaff: boolean;
    bestSellers: Product[];
    stats: {
        products: number;
        available: number;
        bestSeller: number;
        customers: number;
    } | null;
    categories: { category: string; total: number }[];
    latestCustomers: { id: number; name: string; created_at: string }[];
    recentOrders: RecentOrder[];
    lastOrder: LastOrder | null;
    storePhone: string | null;
};

const rupiah = (value: Product["price"]) =>
    value === null
        ? "Harga belum diisi"
        : new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              maximumFractionDigits: 0,
          }).format(Number(value));

const panel =
    "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";

export default function Dashboard({
    isStaff,
    bestSellers,
    stats,
    categories,
    latestCustomers,
    recentOrders,
    lastOrder,
    storePhone,
}: Props) {
    const cards = stats
        ? [
              ["Total produk", stats.products],
              ["Produk tersedia", stats.available],
              ["Best seller", stats.bestSeller],
              ["Customer", stats.customers],
          ]
        : [];

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <h1 className="text-xl font-semibold">
                    {isStaff ? "Ringkasan toko" : "Menu favorit di Kiat Coffee"}
                </h1>

                {stats && (
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {cards.map(([label, value]) => (
                            <div key={label} className={panel}>
                                <p className="text-sm text-muted-foreground">
                                    {label}
                                </p>
                                <p className="mt-1 text-3xl font-bold tabular-nums">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {stats && (
                    <div className="grid gap-4 lg:grid-cols-2">
                        <section className={panel}>
                            <h2 className="mb-4 font-semibold">
                                Produk per kategori
                            </h2>
                            {categories.length === 0 ? (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada produk.
                                </p>
                            ) : (
                                <ResponsiveContainer width="100%" height={260}>
                                    <BarChart data={categories}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                        />
                                        <XAxis
                                            dataKey="category"
                                            tick={{ fontSize: 12 }}
                                        />
                                        <YAxis
                                            allowDecimals={false}
                                            width={32}
                                        />
                                        <Tooltip
                                            cursor={{ fillOpacity: 0.1 }}
                                        />
                                        <Bar
                                            dataKey="total"
                                            name="Jumlah produk"
                                            fill="#946c0a"
                                            radius={[6, 6, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </section>

                        <section className={panel}>
                            <h2 className="mb-4 font-semibold">
                                Customer terbaru
                            </h2>
                            {latestCustomers.length === 0 && (
                                <p className="text-sm text-muted-foreground">
                                    Belum ada customer.
                                </p>
                            )}
                            <ul className="divide-y">
                                {latestCustomers.map((u) => (
                                    <li
                                        key={u.id}
                                        className="flex justify-between gap-3 py-2 text-sm"
                                    >
                                        <span className="truncate">
                                            {u.name}
                                        </span>
                                        <span className="shrink-0 text-muted-foreground">
                                            {new Date(
                                                u.created_at,
                                            ).toLocaleDateString("id-ID")}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>
                )}

                {stats && <RecentOrders orders={recentOrders} />}

                {!isStaff && (
                    <LastOrderCard order={lastOrder} storePhone={storePhone} />
                )}

                <section className={panel}>
                    <h2 className="mb-4 font-semibold">Best seller</h2>
                    {bestSellers.length === 0 && (
                        <p className="text-sm text-muted-foreground">
                            Belum ada produk yang ditandai best seller.
                        </p>
                    )}
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {bestSellers.map((p) => (
                            <Link
                                key={p.id}
                                href={`/produk/${p.slug}`}
                                className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted"
                            >
                                {p.image ? (
                                    <img
                                        src={p.image}
                                        alt=""
                                        className="size-16 rounded-md object-cover"
                                    />
                                ) : (
                                    <div className="size-16 rounded-md bg-muted" />
                                )}
                                <div className="min-w-0">
                                    <p className="truncate font-medium">
                                        {p.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground capitalize">
                                        {p.category}
                                    </p>
                                    <p className="text-sm font-semibold">
                                        {rupiah(p.price)}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: "Dashboard", href: dashboard() }],
};
