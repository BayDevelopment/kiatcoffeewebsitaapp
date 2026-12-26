<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Product extends Model
{
    protected $fillable = ['name', 'slug', 'category', 'description', 'price', 'image', 'is_available'];

    protected $casts = ['is_available' => 'boolean'];

    protected $appends = ['image_url'];

    public function sizes(): HasMany
    {
        return $this->hasMany(ProductSize::class)->orderBy('price');
    }

    protected function imageUrl(): Attribute
    {
        return Attribute::get(function () {
            if (! $this->image) {
                return null;
            }

            if (Str::startsWith($this->image, 'http')) {
                return $this->image;
            }

            /** @var \Illuminate\Filesystem\FilesystemAdapter $disk */
            $disk = Storage::disk('public');

            return $disk->url($this->image);
        });
    }
}
