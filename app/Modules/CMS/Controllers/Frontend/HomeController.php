<?php

namespace App\Modules\CMS\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Modules\CMS\Http\Resources\Admin\SliderResource;
use App\Modules\CMS\Models\Slider;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    private const int CATEGORY_PRODUCTS_LIMIT = 6;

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
        ]);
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
