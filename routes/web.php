<?php

use App\Http\Controllers\Customer\ProductController as CustomerProductController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\GuestController;
use App\Http\Controllers\Kasir\ProductController as KasirProductController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::get('/', [GuestController::class, 'index'])->name('home');

// Publik: bisa dibuka tanpa login
Route::get('/produk', [ProductController::class, 'index'])->name('produk.index');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::middleware('role:kasir')
        ->prefix('kasir')
        ->name('kasir.')
        ->group(function () {
            Route::resource('produk', KasirProductController::class)
                ->only(['index', 'store', 'update', 'destroy'])
                ->parameters(['produk' => 'product']);
        });

    Route::middleware('role:customer')
        ->prefix('customer')
        ->name('customer.')
        ->group(function () {
            Route::get('produk', [CustomerProductController::class, 'index'])->name('produk.index');
        });
});

require __DIR__ . '/settings.php';
