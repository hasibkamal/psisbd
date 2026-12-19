<?php

// app/Modules/CMS/Routes/api.php

use App\Modules\CMS\Controllers\Api\ConfigurationApiController;
use App\Modules\CMS\Controllers\Api\SliderApiController;
use Illuminate\Support\Facades\Route;

Route::middleware(['api', 'auth:sanctum'])->prefix('api')->group(function () {
    Route::get('/cms/sliders', [SliderApiController::class, 'index'])->name('api.cms.sliders.index');
    Route::get('/cms/sliders/{slider}', [SliderApiController::class, 'show'])->name('api.cms.sliders.show');

    Route::get('/cms/configurations', [ConfigurationApiController::class, 'index'])->name('api.cms.configurations.index');
    Route::get('/cms/configurations/{configuration}', [ConfigurationApiController::class, 'show'])->name('api.cms.configurations.show');
});
