import { Head, usePage } from "@inertiajs/react";
import {
    BadgeCheck,
    ChartColumn,
    Coffee,
    Package,
    Star,
    UserRound,
    Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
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
import SalesReport, { type Report } from "@/components/sales-report";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/components/ui/dialog";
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
    report: Report | null;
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

const priceText = (p: Product) => {
    if (p.price === null) {
        return p.category === "minuman"
            ? "Harga per ukuran"
            : "Harga belum diisi";
    }

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(p.price));
};

const initials = (name: string) =>
    name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");

const joinDate = (date: string) =>
    new Date(date).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

// "Baru" = mendaftar dalam 7 hari terakhir
const isNewCustomer = (date: string) =>
    Date.now() - new Date(date).getTime() < 7 * 24 * 60 * 60 * 1000;

const panel =
    "rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border";
const iconBadge =
    "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f6c844]/25 text-[#946c0a] dark:text-[#f6c844]";

function SectionTitle({
    icon: Icon,
    children,
}: {
    icon: LucideIcon;
    children: React.ReactNode;
}) {
    return (
        <div className="mb-4 flex items-center gap-3">
            <span className={iconBadge}>
                <Icon className="size-5" />
            </span>
            <h2 className="font-bold">{children}</h2>
        </div>
    );
}

function EmptyState({
    icon: Icon,
    title,
    description,
}: {
    icon: LucideIcon;
    title: string;
    description: string;
}) {
    return (
        <div className="flex flex-col items-center justify-center py-10 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-[#f6c844]/20 text-[#946c0a] dark:text-[#f6c844]">
                <Icon className="size-7" />
            </span>
            <p className="mt-4 font-bold">{title}</p>
            <p className="mt-1 max-w-xs text-sm text-muted-foreground">
                {description}
            </p>
        </div>
    );
}

function ProductImage({
    product,
    className,
}: {
    product: Product;
    className: string;
}) {
    return product.image ? (
        <img
            src={product.image}
            alt=""
            className={`${className} object-cover`}
        />
    ) : (
        <div
            className={`${className} flex items-center justify-center bg-muted text-muted-foreground`}
        >
            <Coffee className="size-6" />
        </div>
    );
}

export default function Dashboard({
    isStaff,
    report,
    bestSellers,
    stats,
    categories,
    latestCustomers,
    recentOrders,
    lastOrder,
    storePhone,
}: Props) {
    const { auth } = usePage<{ auth: { user: { name: string } } }>().props;
    const [selected, setSelected] = useState<Product | null>(null);

    const cards: [string, number, LucideIcon][] = stats
        ? [
              ["Total produk", stats.products, Package],
              ["Produk tersedia", stats.available, BadgeCheck],
              ["Best seller", stats.bestSeller, Star],
              ["Customer", stats.customers, Users],
          ]
        : [];

    return (
        <>
            <Head title="Dashboard" />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <header className="relative overflow-hidden rounded-3xl border border-[#f6c844]/40 bg-gradient-to-br from-[#fbe7a8] via-[#fdf4d6] to-white p-6 text-[#171717] dark:border-[#f6c844]/20 dark:from-[#f6c844]/20 dark:via-neutral-900 dark:to-neutral-900 dark:text-white">
                    <div
                        aria-hidden="true"
                        className="blob pointer-events-none absolute -top-16 -right-10 size-52 bg-[#f6c844]/40 blur-2xl dark:bg-[#f6c844]/20"
                    />
                    <div className="relative">
                        <p className="text-sm font-semibold text-[#946c0a] dark:text-[#f6c844]">
                            Halo, {auth.user.name}
                        </p>
                        <h1 className="mt-1 text-2xl font-extrabold">
                            {isStaff
                                ? "Ringkasan toko"
                                : "Menu favorit di Kiat Coffee"}
                        </h1>
                        <p className="mt-1 text-sm text-neutral-600 dark:text-white/70">
                            {isStaff
                                ? "Pantau produk, customer, dan pesanan terbaru."
                                : "Pilih kopi andalanmu hari ini."}
                        </p>
                    </div>
                </header>

                {stats && (
                    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {cards.map(([label, value, Icon]) => (
                            <div
                                key={label}
                                className={`${panel} transition hover:-translate-y-0.5`}
                            >
                                <span className={iconBadge}>
                                    <Icon className="size-5" />
                                </span>
                                <p className="mt-4 text-3xl font-extrabold tabular-nums">
                                    {value}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {label}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

                {report && <SalesReport report={report} />}

                {stats && (
                    <div className="grid gap-4 lg:grid-cols-2">
                        <section className={panel}>
                            <SectionTitle icon={ChartColumn}>
                                Produk per kategori
                            </SectionTitle>
                            {categories.length === 0 ? (
                                <EmptyState
                                    icon={ChartColumn}
                                    title="Belum ada data"
                                    description="Grafik muncul setelah produk ditambahkan."
                                />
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
                                            contentStyle={{
                                                background: "var(--popover)",
                                                color: "var(--popover-foreground)",
                                                borderColor: "var(--border)",
                                                borderRadius: 12,
                                            }}
                                        />
                                        <Bar
                                            dataKey="total"
                                            name="Jumlah produk"
                                            fill="#946c0a"
                                            radius={[10, 10, 0, 0]}
                                            maxBarSize={72}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </section>

                        <section className={panel}>
                            <SectionTitle icon={Users}>
                                Customer terbaru
                            </SectionTitle>
                            {latestCustomers.length === 0 ? (
                                <EmptyState
                                    icon={UserRound}
                                    title="Belum ada customer"
                                    description="Customer yang baru mendaftar akan tampil di sini."
                                />
                            ) : (
                                <ul className="max-h-[300px] space-y-1 overflow-y-auto pr-1">
                                    {latestCustomers.map((u) => (
                                        <li
                                            key={u.id}
                                            className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/60"
                                        >
                                            <span
                                                aria-hidden="true"
                                                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f6c844]/25 text-sm font-bold text-[#946c0a] dark:text-[#f6c844]"
                                            >
                                                {initials(u.name)}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-sm font-semibold">
                                                    {u.name}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    Bergabung{" "}
                                                    <time
                                                        dateTime={u.created_at}
                                                    >
                                                        {joinDate(u.created_at)}
                                                    </time>
                                                </p>
                                            </div>
                                            {isNewCustomer(u.created_at) && (
                                                <span className="shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                                    Baru
                                                </span>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </section>
                    </div>
                )}

                {stats && <RecentOrders orders={recentOrders} />}

                {!isStaff && (
                    <LastOrderCard order={lastOrder} storePhone={storePhone} />
                )}

                <section className={panel}>
                    <SectionTitle icon={Star}>Best seller</SectionTitle>
                    {bestSellers.length === 0 ? (
                        <EmptyState
                            icon={Coffee}
                            title="Belum ada best seller"
                            description="Produk yang ditandai best seller akan tampil di sini."
                        />
                    ) : (
                        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                            {bestSellers.map((p) => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => setSelected(p)}
                                    className="flex cursor-pointer items-center gap-3 rounded-2xl border p-3 text-left transition hover:-translate-y-0.5 hover:bg-muted hover:shadow-md"
                                >
                                    <ProductImage
                                        product={p}
                                        className="size-16 shrink-0 rounded-xl"
                                    />
                                    <div className="min-w-0">
                                        <p className="truncate font-semibold">
                                            {p.name}
                                        </p>
                                        <p className="text-sm text-muted-foreground capitalize">
                                            {p.category}
                                        </p>
                                        <p className="text-sm font-bold text-[#946c0a] dark:text-[#f6c844]">
                                            {priceText(p)}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <Dialog
                open={selected !== null}
                onOpenChange={(open) => !open && setSelected(null)}
            >
                {selected && (
                    <DialogContent>
                        <ProductImage
                            product={selected}
                            className="mt-6 h-64 w-full rounded-2xl"
                        />
                        <DialogTitle>{selected.name}</DialogTitle>
                        <DialogDescription className="capitalize">
                            {selected.category}
                        </DialogDescription>
                        <p className="font-bold">{priceText(selected)}</p>
                    </DialogContent>
                )}
            </Dialog>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: "Dashboard", href: dashboard() }],
};
