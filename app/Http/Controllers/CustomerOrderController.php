<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Services\OrderService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CustomerOrderController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('customer/menu', [
            'products' => Product::with('sizes')->where('is_available', true)->get(),
        ]);
    }

    public function store(Request $request, OrderService $service): \Symfony\Component\HttpFoundation\Response
    {
        $order = $service->create($request->validate(OrderService::RULES));

        return redirect()->route('orders.show', $order->code);
    }

    public function show(string $code): Response
    {
        return Inertia::render('customer/order', [
            'order' => Order::with('items')->where('code', $code)->firstOrFail(),
        ]);
    }
}
