<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CustomerOrderController extends Controller
{
    public function index()
    {
        return Inertia::render('customer/menu', [
            'products' => Product::with('sizes')->where('is_available', true)->get(),
        ]);
    }

    public function store(Request $request, OrderService $service)
    {
        $order = $service->create($request->validate(OrderService::RULES));

        return redirect()->route('orders.show', $order->code);
    }

    public function show(string $code)
    {
        return Inertia::render('customer/order', [
            'order' => Order::with('items')->where('code', $code)->firstOrFail(),
        ]);
    }
}
