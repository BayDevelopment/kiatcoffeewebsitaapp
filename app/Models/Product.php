<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $name
 * @property string $slug
 * @property string $category
 * @property string|null $description
 * @property int|null $price
 * @property string|null $image
 * @property string|null $image_url
 * @property bool $is_available
 * @property bool $is_best_seller
 * @property bool $is_new
 * @property Collection<int, ProductSize> $sizes
 */
class Product extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'category',
        'description',
        'price',
        'image',
        'is_available',
        'is_best_seller',
        'is_new',
    ];

    protected $casts = [
        'is_available' => 'boolean',
        'is_best_seller' => 'boolean',
        'is_new' => 'boolean',
    ];

    protected $appends = ['image_url'];

    /** @return HasMany<ProductSize, $this> */
    public function sizes(): HasMany
    {
        return $this->hasMany(ProductSize::class)->orderBy('price');
    }

    /** @return Attribute<string|null, never> */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }

            if (Str::startsWith($this->image, ['http', '/storage/'])) {
                return $this->image;
            }

            /** @var FilesystemAdapter $disk */
            $disk = Storage::disk('public');

            return $disk->url($this->image);
        });
    }
}
