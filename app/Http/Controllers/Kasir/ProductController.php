<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('kasir/products', [
            'products' => Product::with('sizes')->latest()->get(),
        ]);
    }

    public function store(Request $request): \Symfony\Component\HttpFoundation\Response
    {
        $this->save($request, new Product);

        return back()->with('success', 'Produk ditambahkan.');
    }

    public function update(Request $request, Product $product): \Symfony\Component\HttpFoundation\Response
    {
        $this->save($request, $product);

        return back()->with('success', 'Produk diperbarui.');
    }

    public function destroy(Product $product): \Symfony\Component\HttpFoundation\Response
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }
        $product->delete();

        return back()->with('success', 'Produk dihapus.');
    }

    private function save(Request $request, Product $product): void
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'category' => ['required', 'in:makanan,minuman'],
            'description' => ['nullable', 'string'],
            'is_available' => ['boolean'],
            'image' => ['nullable', 'image', 'max:2048'],
            // makanan: satu harga
            'price' => ['exclude_unless:category,makanan', 'required', 'integer', 'min:0'],
            // minuman: harga per size
            'sizes' => ['exclude_unless:category,minuman', 'required', 'array', 'min:1'],
            'sizes.*.size' => ['exclude_unless:category,minuman', 'required', 'distinct', 'in:small,medium,large'],
            'sizes.*.price' => ['exclude_unless:category,minuman', 'required', 'integer', 'min:0'],
        ]);

        $sizes = $data['sizes'] ?? [];
        unset($data['sizes'], $data['image']);

        if ($data['category'] === 'minuman') {
            $data['price'] = null;
        }

        if (! $product->exists) {
            $data['slug'] = Str::slug($data['name']).'-'.Str::lower(Str::random(4));
        }

        if ($request->hasFile('image')) {
            if ($product->image) {
                Storage::disk('public')->delete($product->image);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        DB::transaction(function () use ($product, $data, $sizes) {
            $product->fill($data)->save();
            $product->sizes()->delete();
            $product->sizes()->createMany($sizes);
        });
    }
}
