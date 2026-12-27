<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * @property int $id
 * @property string $code
 * @property string $customer_name
 * @property string $status
 * @property int $total
 * @property string $order_type
 */
class Order extends Model
{
    protected $fillable = [
        'code',
        'customer_name',
        'cashier_id',
        'status',
        'payment_method',
        'total',
        'paid_amount',
        'change_amount',
    ];

    /** @return HasMany<OrderItem, $this> */
    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /** @return BelongsTo<User, $this> */
    public function cashier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'cashier_id');
    }
}
