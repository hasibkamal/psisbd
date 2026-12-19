<?php

namespace App\Modules\CMS\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\Product\Models\ProductCategory;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('CMS/Frontend/page/about-us', [
            'catalogueCounts' => [
                'categories' => ProductCategory::active()->withoutArchived()->count(),
            ],
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('CMS/Frontend/page/contact-us');
    }
}
