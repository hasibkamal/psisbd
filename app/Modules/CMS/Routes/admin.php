<?php

// app/Modules/CMS/Routes/admin.php

use App\Modules\CMS\Controllers\Admin\ConfigurationController;
use App\Modules\CMS\Controllers\Admin\ContactController;
use App\Modules\CMS\Controllers\Admin\ErrorLogsController;
use App\Modules\CMS\Controllers\Admin\SliderController;
use App\Modules\CMS\Controllers\Admin\TestimonialController;
use Illuminate\Support\Facades\Route;

Route::middleware(['web', 'auth', 'check'])->group(function () {

    Route::resource('admin/cms/sliders', SliderController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.cms.sliders');

    Route::controller(SliderController::class)
        ->prefix('admin/cms/sliders')
        ->name('admin.cms.sliders.')
        ->group(function () {
            Route::post('/{slider}/toggle-active', 'toggleActive')->name('toggle-active');
        });

    Route::resource('admin/cms/testimonials', TestimonialController::class)
        ->only(['index', 'create', 'store', 'show', 'edit', 'update', 'destroy'])
        ->names('admin.cms.testimonials');

    Route::post('admin/cms/testimonials/{testimonial}/toggle-active', [TestimonialController::class, 'toggleActive'])
        ->name('admin.cms.testimonials.toggle-active');

    Route::resource('admin/cms/contacts', ContactController::class)
        ->only(['index', 'show', 'destroy'])
        ->names('admin.cms.contacts');

    Route::post('admin/cms/contacts/{contact}/toggle-read', [ContactController::class, 'toggleRead'])
        ->name('admin.cms.contacts.toggle-read');

    Route::prefix('admin/cms/configuration')
        ->name('admin.cms.configuration.')
        ->controller(ConfigurationController::class)
        ->group(function () {
            Route::get('/', 'edit')->name('edit');
            Route::put('/', 'update')->name('update');
        });

    Route::get('admin/cms/error-logs', [ErrorLogsController::class, 'index'])
        ->name('admin.cms.error-logs.index');
});
