<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use App\Models\Location;
use App\Models\Moment;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;
use App\Models\InstagramAccount;

class GuestController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('welcome', [
            'menuItems' => Inertia::defer(fn() => $this->menuItems()),
            'galleries' => Inertia::defer(fn() => $this->photos(Gallery::class)),
            'moments' => Inertia::defer(fn() => $this->photos(Moment::class)),
            'instagram' => InstagramAccount::value('username'),
            'location' => Location::first()?->only([
                'address',
                'phone',
                'email',
                'weekday_hours',
                'weekend_hours',
                'embed_url',
            ]),
        ]);
    }

    private function menuItems()
    {
        return Product::with('sizes')
            ->where('is_available', true)
            ->where(fn($q) => $q->where('is_best_seller', true)
                ->orWhere('is_new', true))
            ->orderByDesc('is_best_seller')
            ->latest()
            ->take(6)
            ->get()
            ->map(fn(Product $p) => [
                'id' => $p->id,
                'name' => $p->name,
                'desc' => $p->description,
                'image' => $p->image_url,
                'price' => $p->category === 'minuman'
                    ? $p->sizes->min('price')
                    : $p->price,
                'startsFrom' => $p->category === 'minuman' && $p->sizes->count() > 1,
                'isBestSeller' => $p->is_best_seller,
                'isNew' => $p->is_new,
            ]);
    }

    private function photos(string $model)
    {
        return $model::latest()->get()->map(fn($photo) => [
            'id' => $photo->id,
            'image_url' => $this->imageUrl($photo->image_url ?? $photo->image),
            'alt' => $photo->alt,
        ]);
    }

    private function imageUrl(?string $path): ?string
    {
        if (! $path || Str::startsWith($path, ['http', '/storage/'])) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }
}
