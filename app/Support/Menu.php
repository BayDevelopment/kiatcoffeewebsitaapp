<?php

namespace App\Support;

use App\Models\Product;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Menu
{
    /** Bentuk data produk yang dipakai MenuGrid di frontend. */
    public static function products(): Collection
    {
        return Product::with('sizes')
            ->where('is_available', true)
            ->orderBy('name')
            ->get()
            ->map(fn(Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'category' => $p->category, // makanan | minuman
                'image_url' => self::imageUrl($p->image),
                // minuman pakai harga per ukuran, makanan pakai kolom price
                'prices' => $p->sizes->isNotEmpty()
                    ? $p->sizes->map(fn($s) => ['size' => $s->size, 'price' => $s->price])->values()->all()
                    : ($p->price !== null ? [['size' => null, 'price' => $p->price]] : []),
            ])
            // produk tanpa harga tidak bisa dipesan
            ->filter(fn(array $p) => count($p['prices']) > 0)
            ->values();
    }

    private static function imageUrl(?string $image): ?string
    {
        if (! $image) {
            return null;
        }

        return Str::startsWith($image, ['http://', 'https://', '/'])
            ? $image
            : Storage::disk('public')->url($image);
    }
}
