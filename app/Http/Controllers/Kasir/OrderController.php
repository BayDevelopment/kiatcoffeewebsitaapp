<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Services\OrderService;
use App\Support\Menu;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    // daftar pesanan
    public function index(): Response
    {
        return Inertia::render('kasir/pesanan/index', [
            'orders' => Order::with('items')->latest()->paginate(20),
        ]);
    }

    // halaman buat pesanan baru
    public function create(): Response
    {
        return Inertia::render('kasir/pemesanan/index', [
            'products' => Menu::products(),
        ]);
    }

    // pembeli langsung di kasir: buat pesanan sekaligus bayar
    public function store(Request $request, OrderService $service): RedirectResponse
    {
        $data = $request->validate(array_merge(OrderService::RULES, $this->paymentRules(), [
            'order_type' => ['required', 'in:dine_in,takeaway,delivery'],
            'phone' => ['nullable', 'required_if:order_type,delivery', 'string', 'max:20'],
            'address' => ['nullable', 'required_if:order_type,delivery', 'string', 'max:500'],
        ]));

        DB::transaction(function () use ($data, $request, $service) {
            $order = $service->create($data);
            $service->pay($order, $data['payment_method'], $data['paid_amount'] ?? null, $request->user()->id);
        });

        return back()->with('success', 'Transaksi berhasil.');
    }

    // bayar pesanan yang dibuat customer
    public function pay(Request $request, Order $order, OrderService $service): RedirectResponse
    {
        $data = $request->validate($this->paymentRules());

        DB::transaction(function () use ($data, $request, $order, $service) {
            // kunci baris supaya tidak terbayar dua kali
            $locked = Order::lockForUpdate()->findOrFail($order->id);
            $this->ensureStatus($locked, 'pending', 'Pesanan ini tidak bisa dibayar.');
            $service->pay($locked, $data['payment_method'], $data['paid_amount'] ?? null, $request->user()->id);
        });

        return back()->with('success', 'Pembayaran berhasil.');
    }

    public function complete(Order $order): RedirectResponse
    {
        $this->ensureStatus($order, 'paid', 'Pesanan belum dibayar.');
        $order->update(['status' => 'completed']);

        return back()->with('success', 'Pesanan selesai.');
    }

    public function cancel(Order $order): RedirectResponse
    {
        DB::transaction(function () use ($order) {
            $locked = Order::lockForUpdate()->findOrFail($order->id);
            $this->ensureStatus($locked, 'pending', 'Pesanan tidak bisa dibatalkan.');
            $locked->update(['status' => 'cancelled']);
        });

        return back()->with('success', 'Pesanan dibatalkan.');
    }

    private function ensureStatus(Order $order, string $status, string $message): void
    {
        if ($order->status !== $status) {
            throw ValidationException::withMessages(['status' => $message]);
        }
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
