<?php

namespace App\Modules\CMS\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Models\Service;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function about(): Response
    {
        // Live figures for the About header; each counts only what visitors can actually open.
        return Inertia::render('CMS/Frontend/page/about-us', [
            'catalogueCounts' => [
                'services' => Service::query()->status(ServiceStatus::Published)->withoutArchived()->count(),
                'consultations' => Consultation::query()->status(ConsultationStatus::Published)->withoutArchived()->count(),
                'categories' => ProductCategory::active()->withoutArchived()->count(),
                'products' => Product::query()->status(ProductStatus::Published)->withoutArchived()->count(),
            ],
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('CMS/Frontend/page/contact-us');
    }
}
