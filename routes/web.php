<?php

use App\Http\Controllers\Customer\OrderController as CustomerOrderController;
use App\Http\Controllers\Customer\ProductController as CustomerProductController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\Kasir\OrderController as KasirOrderController;
use App\Http\Controllers\Kasir\ProductController as KasirProductController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', [GuestController::class, 'index'])->name('home');

// Publik: bisa dibuka tanpa login
Route::get('/produk', [ProductController::class, 'index'])->name('produk.index');

Route::middleware('auth')->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
});

Route::middleware(['auth', 'role:kasir'])->prefix('kasir')->name('kasir.')->group(function () {
    Route::resource('produk', KasirProductController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->parameters(['produk' => 'product']);

    Route::get('pemesanan', [KasirOrderController::class, 'create'])->name('pemesanan.create');
    Route::post('pemesanan', [KasirOrderController::class, 'store'])->name('pemesanan.store');

    Route::get('orders', [KasirOrderController::class, 'index'])->name('orders.index');
    Route::post('orders/{order}/pay', [KasirOrderController::class, 'pay'])->name('orders.pay');
    Route::patch('orders/{order}/complete', [KasirOrderController::class, 'complete'])->name('orders.complete');
    Route::patch('orders/{order}/cancel', [KasirOrderController::class, 'cancel'])->name('orders.cancel');
});

Route::middleware(['auth', 'role:customer'])->prefix('customer')->name('customer.')->group(function () {
    Route::get('produk', [CustomerProductController::class, 'index'])->name('produk.index');

    Route::get('pemesanan', [CustomerOrderController::class, 'create'])->name('pemesanan.create');
    Route::post('pemesanan', [CustomerOrderController::class, 'store'])->name('pemesanan.store');
});

require __DIR__ . '/settings.php';
