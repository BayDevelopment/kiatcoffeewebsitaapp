<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * @property string $size
 * @property int $price
 */
class ProductSize extends Model
{
    protected $fillable = ['product_id', 'size', 'price'];

    protected $casts = ['price' => 'integer'];

    /** @return BelongsTo<Product, $this> */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class);
    }
}
