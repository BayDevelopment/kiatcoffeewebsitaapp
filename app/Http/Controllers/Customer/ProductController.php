<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $kategori = in_array($request->query('kategori'), ['makanan', 'minuman'], true)
            ? $request->query('kategori')
            : 'semua';

        $cari = $request->string('cari')->trim()->toString();

        return Inertia::render('customer/produk/index', [
            'kategori' => $kategori,
            'cari' => $cari,
            'products' => Product::with('sizes')
                ->where('is_available', true)
                ->when($kategori !== 'semua', fn($query) => $query->where('category', $kategori))
                ->when($cari !== '', fn($query) => $query->where('name', 'like', "%{$cari}%"))
                ->orderByDesc('is_best_seller')
                ->latest()
                ->orderByDesc('id')
                ->paginate(12)
                ->withQueryString(),
        ]);
    }
}
