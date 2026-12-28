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
        $kategori = $request->query('kategori');

        if (! in_array($kategori, ['makanan', 'minuman'], true)) {
            $kategori = 'semua';
        }

        $products = Product::with('sizes')
            ->where('is_available', true)
            ->when($kategori !== 'semua', fn($q) => $q->where('category', $kategori))
            ->latest()
            ->orderByDesc('id')
            ->paginate(9)
            ->withQueryString();

        return Inertia::render('produk/index', [ // pakai nama page yang sekarang
            'products' => $products,
            'kategori' => $kategori,
        ]);
    }
    public function show(Product $product): Response
    {
        abort_unless($product->is_available, 404);

        return Inertia::render('product/detail-product', [
            'product' => $product->load('sizes'),
        ]);
    }
}
