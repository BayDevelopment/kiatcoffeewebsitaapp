<?php

namespace App\Services;

use App\Models\Order;
use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

class SalesReport
{
    /** @return array<string, array<string, mixed>> */
    public function build(): array
    {
        $now = CarbonImmutable::now();

        // hanya pesanan yang sudah dibayar, dari awal tahun lalu
        $orders = Order::query()
            ->select('id', 'total', 'created_at')
            ->whereIn('status', ['paid', 'completed'])
            ->where('created_at', '>=', $now->subYear()->startOfYear())
            ->withSum('items as cost_total', DB::raw('cost * quantity'))
            ->withCount(['items as missing_cost' => fn($q) => $q->whereNull('cost')])
            ->get();

        $yesterday = $now->subDay();
        $lastMonth = $now->subMonthNoOverflow();
        $lastYear = $now->subYear();

        // [mulai, selesai, satuan grafik, kunci kelompok, label]
        $periods = [
            'today' => [$now->startOfDay(), $now->endOfDay(), 'hour', 'Y-m-d H', 'H:00'],
            'yesterday' => [$yesterday->startOfDay(), $yesterday->endOfDay(), 'hour', 'Y-m-d H', 'H:00'],
            'week' => [$now->startOfWeek(CarbonInterface::MONDAY), $now->endOfWeek(CarbonInterface::SUNDAY), 'day', 'Y-m-d', 'd/m'],
            'month' => [$now->startOfMonth(), $now->endOfMonth(), 'day', 'Y-m-d', 'd'],
            'last_month' => [$lastMonth->startOfMonth(), $lastMonth->endOfMonth(), 'day', 'Y-m-d', 'd'],
            'year' => [$now->startOfYear(), $now->endOfYear(), 'month', 'Y-m', 'M'],
            'last_year' => [$lastYear->startOfYear(), $lastYear->endOfYear(), 'month', 'Y-m', 'M'],
        ];

        return array_map(fn(array $p) => $this->summarize($orders, ...$p), $periods);
    }

    private function summarize(
        Collection $orders,
        CarbonImmutable $from,
        CarbonImmutable $to,
        string $unit,
        string $key,
        string $label,
    ): array {
        $rows = $orders->filter(fn($o) => $o->created_at->betweenIncluded($from, $to));
        $groups = $rows->groupBy(fn($o) => $o->created_at->format($key));
        $chart = [];

        for ($time = $from; $time <= $to; $time = $time->add(1, $unit)) {
            $chart[] = [
                'label' => $time->translatedFormat($label),
                ...$this->totals($groups->get($time->format($key), collect())),
            ];
        }

        return [...$this->totals($rows), 'chart' => $chart];
    }

    private function totals(Collection $rows): array
    {
        $omzet = (int) $rows->sum('total');

        return [
            'omzet' => $omzet,
            // kalau ada item tanpa modal, keuntungan tidak ditebak
            'profit' => $rows->sum('missing_cost') > 0 ? null : $omzet - (int) $rows->sum('cost_total'),
            'orders' => $rows->count(),
        ];
    }
}
