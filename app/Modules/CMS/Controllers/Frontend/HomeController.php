<?php

namespace App\Modules\CMS\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\CMS\Http\Resources\Admin\SliderResource;
use App\Modules\CMS\Models\Slider;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Models\Service;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    private const int CATEGORY_PRODUCTS_LIMIT = 6;

    private const int SERVICES_LIMIT = 8;

    private const int CONSULTATIONS_LIMIT = 6;

    private const int SUMMARY_LENGTH = 160;

    public function index(): Response
    {
        $categories = ProductCategory::active()
            ->sorted()
            ->get();

        $productsByCategory = Product::query()
            ->whereIn('category_id', $categories->pluck('id'))
            ->status(ProductStatus::Published)
            ->get()
            ->groupBy('category_id');

        $featuredProducts = Product::query()
            ->featured()
            ->status(ProductStatus::Published)
            ->limit(12)
            ->get();

        $services = Service::query()
            ->status(ServiceStatus::Published)
            ->withoutArchived()
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->limit(self::SERVICES_LIMIT)
            ->get();

        $consultations = Consultation::query()
            ->status(ConsultationStatus::Published)
            ->withoutArchived()
            ->orderByDesc('is_featured')
            ->orderBy('sort_order')
            ->orderBy('id')
            ->limit(self::CONSULTATIONS_LIMIT)
            ->get();

        return Inertia::render('CMS/Frontend/home/Index', [
            'sliders' => SliderResource::collection(
                Slider::active()->ordered()->get()
            )->resolve(),
            'categories' => $categories->map(
                fn (ProductCategory $category) => $this->mapCategory($category, $productsByCategory->get($category->id, collect()))
            )->values()->all(),
            'featuredProducts' => $featuredProducts->map(
                fn (Product $product) => $this->mapProduct($product)
            )->all(),
            'services' => $services->map(
                fn (Service $service) => $this->mapOffering($service)
            )->all(),
            'consultations' => $consultations->map(
                fn (Consultation $consultation) => $this->mapOffering($consultation)
            )->all(),
        ]);
    }

    /**
     * Maps a service or consultation (same columns) for the home page. The
     * summary is the meta description, falling back to the plain text of the
     * rich-text description.
     *
     * @return array{id: int, name: string, slug: string, image: ?string, summary: string, is_featured: bool}
     */
    private function mapOffering(Service|Consultation $offering): array
    {
        $summary = $offering->seo_meta_description
            ?: html_entity_decode(strip_tags((string) $offering->description));

        return [
            'id' => $offering->id,
            'name' => $offering->name,
            'slug' => $offering->slug,
            'image' => $offering->image ? Storage::url($offering->image) : null,
            'summary' => Str::limit(trim((string) preg_replace('/\s+/', ' ', $summary)), self::SUMMARY_LENGTH),
            'is_featured' => (bool) $offering->is_featured,
        ];
    }

    /**
     * @param  Collection<int, Product>  $products
     * @return array{id: int, name: string, slug: string, image: ?string, icon: null, products: array<int, array<string, mixed>>}
     */
    private function mapCategory(ProductCategory $category, Collection $products): array
    {
        return [
            'id' => $category->id,
            'name' => $category->name,
            'slug' => $category->slug,
            'image' => $category->image ? Storage::url($category->image) : null,
            'icon' => null,
            'products' => $products->take(self::CATEGORY_PRODUCTS_LIMIT)
                ->map(fn (Product $product) => $this->mapProduct($product))
                ->values()
                ->all(),
        ];
    }

    /**
     * @return array{id: int, title: string, slug: string, image: ?string}
     */
    private function mapProduct(Product $product): array
    {
        return [
            'id' => $product->id,
            'title' => $product->name,
            'slug' => $product->slug,
            'image' => $product->image ? Storage::url($product->image) : null,
        ];
    }
}
