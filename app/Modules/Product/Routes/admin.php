<?php

use App\Modules\Product\Controllers\Admin\ConsultationController;
use App\Modules\Product\Controllers\Admin\ProductCategoryController;
use App\Modules\Product\Controllers\Admin\ProductController;
use App\Modules\Product\Controllers\Admin\ServiceController;
use Illuminate\Support\Facades\Route;

Route::middleware(['web', 'auth', 'verified', 'check'])->group(function () {

    /*
    |--------------------------------------------------------------------------
    | Products
    |--------------------------------------------------------------------------
    */
    Route::resource('admin/products', ProductController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.products');

    Route::controller(ProductController::class)
        ->prefix('admin/products')
        ->name('admin.products.')
        ->group(function () {
            Route::post('/{product}/toggle-featured', 'toggleFeatured')->name('toggle-featured');
            Route::post('/{product}/publish', 'publish')->name('publish');
        });

    /*
    |--------------------------------------------------------------------------
    | Consultations
    |--------------------------------------------------------------------------
    */
    Route::resource('admin/consultations', ConsultationController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.consultations');

    Route::controller(ConsultationController::class)
        ->prefix('admin/consultations')
        ->name('admin.consultations.')
        ->group(function () {
            Route::post('/{consultation}/toggle-featured', 'toggleFeatured')->name('toggle-featured');
            Route::post('/{consultation}/publish', 'publish')->name('publish');
        });

    /*
    |--------------------------------------------------------------------------
    | Services
    |--------------------------------------------------------------------------
    */
    Route::resource('admin/services', ServiceController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.services');

    Route::controller(ServiceController::class)
        ->prefix('admin/services')
        ->name('admin.services.')
        ->group(function () {
            Route::post('/{service}/toggle-featured', 'toggleFeatured')->name('toggle-featured');
            Route::post('/{service}/publish', 'publish')->name('publish');
        });

    /*
    |--------------------------------------------------------------------------
    | Product Master Data
    |--------------------------------------------------------------------------
    */
    Route::resource('admin/product-categories', ProductCategoryController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.product-categories');
});
