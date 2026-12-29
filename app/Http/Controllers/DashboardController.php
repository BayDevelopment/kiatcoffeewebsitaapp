<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\Setting;
use App\Models\User;
use App\Services\SalesReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(Request $request, SalesReport $salesReport): Response
    {
        // Selain kasir dianggap customer (akses paling kecil)
        $isStaff = $request->user()->hasRole('kasir');

        // Hanya pesanan milik user yang sedang login
        $last = $isStaff
            ? null
            : Order::query()
            ->where('user_id', $request->user()->id)
            ->with('items')
            ->latest('id')
            ->first();

        $bestSellers = Product::query()
            ->where('is_best_seller', true)
            ->where('is_available', true)
            ->withMin('sizes', 'price') // harga minuman ada di product_sizes
            ->latest()
            ->when($isStaff, fn($query) => $query->take(6)) // customer melihat semua
            ->get()
            ->map(fn(Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'slug' => $p->slug,
                'category' => $p->category,
                'price' => $p->price ?? $p->sizes_min_price,
                'image' => $p->image && ! Str::startsWith($p->image, ['http', '/'])
                    ? Storage::url($p->image)
                    : $p->image,
            ]);

        return Inertia::render('dashboard', [
            'isStaff' => $isStaff,
            'bestSellers' => $bestSellers,
            'lastOrder' => $last ? [
                'code' => $last->code,
                'status' => $last->status,
                'orderType' => $last->order_type,
                'total' => $last->total,
                'createdAt' => $last->created_at?->toIso8601String(),
                'items' => $last->items->map(fn($i) => [
                    'id' => $i->id,
                    'name' => $i->product_name,
                    'size' => $i->size,
                    'quantity' => $i->quantity,
                    'subtotal' => $i->subtotal,
                ]),
            ] : null,
            'storePhone' => $isStaff ? null : Setting::query()->value('no_toko'),
            // Data internal hanya dikirim ke staff. Customer tidak menerimanya sama sekali.
            'report' => $isStaff ? $salesReport->build() : null,
            'stats' => $isStaff ? [
                'products' => Product::count(),
                'available' => Product::where('is_available', true)->count(),
                'bestSeller' => Product::where('is_best_seller', true)->count(),
                'customers' => User::role('customer')->count(),
            ] : null,
            'categories' => $isStaff
                ? Product::query()
                ->selectRaw('category, count(*) as total')
                ->groupBy('category')
                ->get()
                : [],
            'latestCustomers' => $isStaff
                ? User::role('customer')->latest()->take(10)->get(['id', 'name', 'created_at'])
                : [],
            'recentOrders' => $isStaff
                ? Order::query()
                ->whereIn('status', ['paid', 'completed']) // hanya yang sudah dibayar
                ->with(['items', 'cashier:id,name'])
                ->latest()
                ->take(6)
                ->get()
                ->map(fn(Order $o) => [
                    'id' => $o->id,
                    'code' => $o->code,
                    'customer' => $o->customer_name,
                    'cashier' => $o->cashier?->name,
                    'total' => $o->total,
                    'createdAt' => $o->created_at?->toIso8601String(),
                    'items' => $o->items->map(fn($i) => [
                        'id' => $i->id,
                        'name' => $i->product_name,
                        'size' => $i->size,
                        'quantity' => $i->quantity,
                        'subtotal' => $i->subtotal,
                    ]),
                ])
                : [],
        ]);
    }
}
