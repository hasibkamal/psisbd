<?php

use App\Modules\CMS\Controllers\Frontend\ContactController;
use App\Modules\CMS\Controllers\Frontend\HomeController;
use App\Modules\CMS\Controllers\Frontend\PageController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->name('cms.')->group(function () {
    Route::get('/', [HomeController::class, 'index'])->name('index');

    Route::get('/contact', [ContactController::class, 'index'])->name('contact.index');
    Route::post('/contact', [ContactController::class, 'store'])->name('contact.store')->middleware('throttle:5,1');
    Route::get('/about', [PageController::class, 'about'])->name('about.index');
    Route::get('/help', [PageController::class, 'help'])->name('help.index');
    Route::get('/privacy-policy', [PageController::class, 'privacyPolicy'])->name('privacy-policy.index');
    Route::get('/return-refund-rules', [PageController::class, 'returnRefund'])->name('return-refund.index');
    Route::get('/care', [PageController::class, 'csr'])->name('csr.index');
    Route::get('/terms-and-conditions', [PageController::class, 'termsConditions'])->name('terms-conditions.index');
});
