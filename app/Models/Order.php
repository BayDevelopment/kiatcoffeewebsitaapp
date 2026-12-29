<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property string $code
 * @property int|null $user_id
 * @property string|null $phone
 * @property string|null $address
 * @property int|null $voucher_id
 * @property int $discount
 * @property string $customer_name
 * @property string $order_type
 * @property string $status
 * @property string|null $payment_method
 * @property int|null $cashier_id
 * @property int $total
 * @property int|null $paid_amount
 * @property int|null $change_amount
 */
class Order extends Model
{
    protected $fillable = [
        'code',
        'user_id',
        'customer_name',
        'phone',
        'address',
        'voucher_id',
        'discount',
        'order_type',
        'cashier_id',
        'status',
        'payment_method',
        'total',
        'paid_amount',
        'change_amount',
    ];

    protected function casts(): array
    {
        return [
            'total' => 'integer',
            'discount' => 'integer',
            'paid_amount' => 'integer',
            'change_amount' => 'integer',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (Order $order): void {
            if (! empty($order->code)) {
                return;
            }

            do {
                $code = 'KC-' . Str::upper(Str::random(6));
            } while (static::where('code', $code)->exists());

            $order->code = $code;
        });
    }

    /** @return HasMany<OrderItem, $this> */
    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /** @return BelongsTo<User, $this> */
    public function customer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /** @return BelongsTo<Voucher, $this> */
    public function voucher(): BelongsTo
    {
        return $this->belongsTo(Voucher::class);
    }

    /** @return BelongsTo<User, $this> */
    public function cashier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'cashier_id');
    }
}
