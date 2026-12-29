<?php

namespace App\Http\Controllers;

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

        return Inertia::render('product/all-product', [
            'kategori' => $kategori,
            'products' => Product::with('sizes')
                ->where('is_available', true)
                ->when($kategori !== 'semua', fn($query) => $query->where('category', $kategori))
                ->orderByDesc('is_best_seller')
                ->latest()
                ->orderByDesc('id')
                ->paginate(12)
                ->withQueryString(),
        ]);
    }
}
