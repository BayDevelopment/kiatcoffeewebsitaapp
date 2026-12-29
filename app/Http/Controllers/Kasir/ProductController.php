<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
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
        return Inertia::render('kasir/produk/index', [
            'products' => Product::with('sizes')->latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->save($request, new Product);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Produk berhasil ditambahkan.']);

        return back();
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $this->save($request, $product);

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Produk berhasil diperbarui.']);

        return back();
    }

    public function destroy(Product $product): RedirectResponse
    {
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }
        $product->delete();

        Inertia::flash('toast', ['type' => 'success', 'message' => 'Produk berhasil dihapus.']);

        return back();
    }

    private function save(Request $request, Product $product): void
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'category' => ['required', 'in:makanan,minuman'],
            'description' => ['nullable', 'string'],
            'is_available' => ['boolean'],
            'is_best_seller' => ['boolean'],
            'is_new' => ['boolean'],
            'image' => ['nullable', 'image', 'mimes:png', 'max:1024'],
            // makanan: satu harga
            'price' => ['exclude_unless:category,makanan', 'required', 'integer', 'min:0'],
            // minuman: harga per size
            'sizes' => ['exclude_unless:category,minuman', 'required', 'array', 'min:1'],
            'sizes.*.size' => ['exclude_unless:category,minuman', 'required', 'distinct', 'in:small,medium,large'],
            'sizes.*.price' => ['exclude_unless:category,minuman', 'required', 'integer', 'min:0'],
        ], [
            'image.mimes' => 'Foto harus berformat PNG.',
            'image.max' => 'Ukuran foto maksimal 1 MB.',
            'sizes.required' => 'Isi minimal satu harga ukuran.',
        ]);

        $sizes = $data['sizes'] ?? [];
        unset($data['sizes'], $data['image']);

        if ($data['category'] === 'minuman') {
            $data['price'] = null;
        }

        if (! $product->exists) {
            $data['slug'] = Str::slug($data['name']) . '-' . Str::lower(Str::random(4));
        }

        $oldImage = $product->image;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        DB::transaction(function () use ($product, $data, $sizes) {
            $product->fill($data)->save();
            $product->sizes()->delete();
            $product->sizes()->createMany($sizes);
        });

        // foto lama dihapus setelah data baru berhasil tersimpan
        if (isset($data['image']) && $oldImage) {
            Storage::disk('public')->delete($oldImage);
        }
    }
}
