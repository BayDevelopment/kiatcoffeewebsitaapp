<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('product/all-product', [
            'products' => Product::with('sizes')
                ->where('is_available', true)
                ->orderBy('name')
                ->get(),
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
