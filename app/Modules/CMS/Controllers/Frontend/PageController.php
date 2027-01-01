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
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    /** Items per "What we do" tab; the grid adds a "See all" tile after them. */
    private const int SCOPE_LIMIT = 7;

    private const int SUMMARY_LENGTH = 120;

    public function about(): Response
    {
        $services = Service::query()
            ->status(ServiceStatus::Published)
            ->withoutArchived()
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->limit(self::SCOPE_LIMIT)
            ->get();

        $consultations = Consultation::query()
            ->status(ConsultationStatus::Published)
            ->withoutArchived()
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->limit(self::SCOPE_LIMIT)
            ->get();

        // Featured categories first, so the admin's "featured" flag decides what is shown.
        $categories = ProductCategory::active()
            ->withoutArchived()
            ->orderByDesc('is_featured')
            ->sorted()
            ->limit(self::SCOPE_LIMIT)
            ->get();

        return Inertia::render('CMS/Frontend/page/about-us', [
            // Live figures; each counts only what visitors can actually open.
            'catalogueCounts' => [
                'services' => Service::query()->status(ServiceStatus::Published)->withoutArchived()->count(),
                'consultations' => Consultation::query()->status(ConsultationStatus::Published)->withoutArchived()->count(),
                'categories' => ProductCategory::active()->withoutArchived()->count(),
                'products' => Product::query()->status(ProductStatus::Published)->withoutArchived()->count(),
            ],
            'scopeServices' => $services->map(
                fn (Service $service) => $this->mapScopeItem($service->id, $service->name, $service->slug, $service->image, $service->seo_meta_description ?: $service->description)
            )->all(),
            'scopeConsultations' => $consultations->map(
                fn (Consultation $consultation) => $this->mapScopeItem($consultation->id, $consultation->name, $consultation->slug, $consultation->image, $consultation->seo_meta_description ?: $consultation->description)
            )->all(),
            'scopeCategories' => $categories->map(
                fn (ProductCategory $category) => $this->mapScopeItem($category->id, $category->name, $category->slug, $category->image, $category->description)
            )->all(),
        ]);
    }

    /**
     * One card of the About page "What we do" tabs. The summary is plain text, so
     * rich-text descriptions are stripped before they are shortened.
     *
     * @return array{id: int, name: string, slug: string, image: ?string, summary: string}
     */
    private function mapScopeItem(int $id, string $name, string $slug, ?string $image, ?string $summary): array
    {
        $text = html_entity_decode(strip_tags((string) $summary));

        return [
            'id' => $id,
            'name' => $name,
            'slug' => $slug,
            'image' => $image ? Storage::url($image) : null,
            'summary' => Str::limit(trim((string) preg_replace('/\s+/', ' ', $text)), self::SUMMARY_LENGTH),
        ];
    }
}
