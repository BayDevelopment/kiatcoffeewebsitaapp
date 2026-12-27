<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('kasir/orders', [
            'orders' => Order::with('items')->latest()->paginate(20),
            'products' => Product::with('sizes')->where('is_available', true)->get(),
        ]);
    }

    // pembeli langsung di kasir: buat pesanan sekaligus bayar
    public function store(Request $request, OrderService $service): \Symfony\Component\HttpFoundation\Response
    {
        $data = $request->validate(OrderService::RULES + $this->paymentRules());

        DB::transaction(function () use ($data, $request, $service) {
            $order = $service->create($data);
            $service->pay($order, $data['payment_method'], $data['paid_amount'] ?? null, $request->user()->id);
        });

        return back()->with('success', 'Transaksi berhasil.');
    }

    // bayar pesanan yang dibuat customer
    public function pay(Request $request, Order $order, OrderService $service): \Symfony\Component\HttpFoundation\Response
    {
        $data = $request->validate($this->paymentRules());
        $service->pay($order, $data['payment_method'], $data['paid_amount'] ?? null, $request->user()->id);

        return back()->with('success', 'Pembayaran berhasil.');
    }

    public function complete(Order $order): \Symfony\Component\HttpFoundation\Response
    {
        abort_unless($order->status === 'paid', 422, 'Pesanan belum dibayar.');
        $order->update(['status' => 'completed']);

        return back();
    }

    public function cancel(Order $order): \Symfony\Component\HttpFoundation\Response
    {
        abort_unless($order->status === 'pending', 422, 'Pesanan tidak bisa dibatalkan.');
        $order->update(['status' => 'cancelled']);

        return back();
    }

    /** @return array<string, array<int, string>> */
    private function paymentRules(): array
    {
        return [
            'payment_method' => ['required', 'in:cash,qris'],
            'paid_amount' => ['nullable', 'required_if:payment_method,cash', 'integer', 'min:0'],
        ];
    }
}
