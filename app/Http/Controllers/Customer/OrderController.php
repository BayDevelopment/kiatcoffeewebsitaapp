<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Services\OrderService;
use App\Support\Menu;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function create(Request $request): Response
    {
        return Inertia::render('customer/pemesanan/index', [
            'products' => Menu::products(),
            'customer' => [
                'name' => $request->user()->name,
                'phone' => $request->user()->phone,
            ],
        ]);
    }

    public function store(Request $request, OrderService $service): RedirectResponse
    {
        $data = $request->validate(array_merge(OrderService::RULES, [
            'order_type' => ['required', 'in:dine_in,takeaway,delivery'], // tambah takeaway
            'phone' => ['nullable', 'required_if:order_type,delivery', 'string', 'max:20'],
            'address' => ['nullable', 'required_if:order_type,delivery', 'string', 'max:500'],
        ]));

        $order = DB::transaction(function () use ($data, $request, $service) {
            $order = $service->create($data);
            // pemilik pesanan diambil dari sesi login, bukan dari input
            $order->forceFill(['user_id' => $request->user()->id])->save();

            return $order;
        });

        return back()->with('success', "Pesanan {$order->code} dibuat. Silakan bayar di kasir.");
    }
}
