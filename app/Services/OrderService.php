<?php

namespace App\Services;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderService
{
    public const RULES = [
        'customer_name' => ['required', 'string', 'max:100'],
        'items' => ['required', 'array', 'min:1', 'max:50'],
        'items.*.product_id' => ['required', 'integer', 'exists:products,id'],
        'items.*.size' => ['nullable', 'in:small,medium,large'],
        'items.*.quantity' => ['required', 'integer', 'min:1', 'max:100'],
    ];

    // harga selalu diambil dari database, bukan dari frontend
    /** @param  array<string, mixed>  $data */
    public function create(array $data): Order
    {
        return DB::transaction(function () use ($data) {
            $order = Order::create([
                'code' => 'KC-' . now()->format('ymd') . '-' . Str::upper(Str::random(5)),
                'customer_name' => $data['customer_name'],
                'order_type' => $data['order_type'],
                // no. HP dan alamat hanya disimpan untuk delivery
                'phone' => $data['order_type'] === 'delivery' ? $data['phone'] : null,
                'address' => $data['order_type'] === 'delivery' ? $data['address'] : null,
            ]);

            $total = 0;

            foreach ($data['items'] as $i => $item) {
                $product = Product::with('sizes')->findOrFail((int) $item['product_id']);

                if (! $product->is_available) {
                    throw ValidationException::withMessages([
                        "items.$i.product_id" => "{$product->name} sedang tidak tersedia.",
                    ]);
                }

                $size = null;
                $price = $product->price;

                if ($product->category === 'minuman') {
                    $size = $item['size'] ?? null;
                    $price = $product->sizes->firstWhere('size', $size)?->price;
                }

                if ($price === null) {
                    throw ValidationException::withMessages([
                        "items.$i.size" => "Pilih size yang tersedia untuk {$product->name}.",
                    ]);
                }

                $subtotal = $price * $item['quantity'];
                $total += $subtotal;

                $order->items()->create([
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'size' => $size,
                    'price' => $price,
                    'quantity' => $item['quantity'],
                    'subtotal' => $subtotal,
                ]);
            }

            $order->update(['total' => $total]);

            return $order;
        });
    }

    public function pay(Order $order, string $method, ?int $paid, int $cashierId): void
    {
        DB::transaction(function () use ($order, $method, $paid, $cashierId) {
            $order = Order::lockForUpdate()->findOrFail($order->id);

            if ($order->status !== 'pending') {
                throw ValidationException::withMessages(['status' => 'Pesanan ini sudah diproses.']);
            }

            $paid = $method === 'qris' ? $order->total : (int) $paid;

            if ($paid < $order->total) {
                throw ValidationException::withMessages(['paid_amount' => 'Uang yang dibayar kurang.']);
            }

            $order->update([
                'status' => 'paid',
                'payment_method' => $method,
                'paid_amount' => $paid,
                'change_amount' => $paid - $order->total,
                'cashier_id' => $cashierId,
            ]);
        });
    }
}
