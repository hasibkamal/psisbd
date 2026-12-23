<?php

use App\Modules\Product\Controllers\Frontend\ConsultationController;
use App\Modules\Product\Controllers\Frontend\ProductController;
use App\Modules\Product\Controllers\Frontend\ServiceController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->group(function () {
    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::get('/products/{product:slug}', [ProductController::class, 'show'])->name('products.show');

    Route::get('/services', [ServiceController::class, 'index'])->name('services.index');
    Route::get('/services/{service:slug}', [ServiceController::class, 'show'])->name('services.show');

    Route::get('/consultations', [ConsultationController::class, 'index'])->name('consultations.index');
    Route::get('/consultations/{consultation:slug}', [ConsultationController::class, 'show'])->name('consultations.show');
});
