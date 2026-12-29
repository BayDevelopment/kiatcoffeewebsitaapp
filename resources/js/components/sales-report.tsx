import { useState } from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

type Totals = { omzet: number; profit: number | null; orders: number };

const periods = {
    today: "Hari ini",
    yesterday: "Kemarin",
    week: "Minggu ini",
    month: "Bulan ini",
    last_month: "Bulan lalu",
    year: "Tahun ini",
    last_year: "Tahun lalu",
};

type Period = keyof typeof periods;

export type Report = Record<
    Period,
    Totals & { chart: (Totals & { label: string })[] }
>;

const rupiah = (n: number) =>
    new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(n);

const compact = (n: number) =>
    new Intl.NumberFormat("id-ID", { notation: "compact" }).format(n);

export default function SalesReport({ report }: { report: Report }) {
    const [period, setPeriod] = useState<Period>("today");
    const data = report[period];

    const cards = [
        ["Omzet", rupiah(data.omzet)],
        [
            "Keuntungan",
            data.profit === null ? "Belum bisa dihitung" : rupiah(data.profit),
        ],
        ["Pesanan", String(data.orders)],
    ];

    return (
        <section className="rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border">
            <h2 className="font-bold">Laporan penjualan</h2>

            <div className="mt-3 flex flex-wrap gap-2">
                {(Object.keys(periods) as Period[]).map((key) => (
                    <button
                        key={key}
                        type="button"
                        aria-pressed={period === key}
                        onClick={() => setPeriod(key)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm font-semibold ${period === key ? "border-[#946c0a] bg-[#946c0a] text-white" : "hover:bg-muted"}`}
                    >
                        {periods[key]}
                    </button>
                ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {cards.map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-muted/50 p-4">
                        <p className="text-sm text-muted-foreground">{label}</p>
                        <p className="mt-1 text-2xl font-extrabold tabular-nums">
                            {value}
                        </p>
                    </div>
                ))}
            </div>

            {data.profit === null && (
                <p className="mt-3 text-sm text-amber-700 dark:text-amber-400">
                    Ada item terjual yang modalnya belum tercatat di periode
                    ini, jadi keuntungan tidak ditampilkan.
                </p>
            )}

            <div className="mt-4">
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={data.chart}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                        <YAxis tickFormatter={compact} width={52} />
                        <Tooltip
                            formatter={(value) => rupiah(Number(value))}
                            cursor={{ fillOpacity: 0.1 }}
                            contentStyle={{
                                background: "var(--popover)",
                                color: "var(--popover-foreground)",
                                borderColor: "var(--border)",
                                borderRadius: 12,
                            }}
                        />
                        <Legend />
                        <Bar dataKey="omzet" name="Omzet" fill="#f6c844" />
                        <Bar
                            dataKey="profit"
                            name="Keuntungan"
                            fill="#946c0a"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
