<?php

namespace App\Modules\Product\Database\Seeders;

use App\Models\User;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Imports\ProductImagesImport;
use App\Modules\Product\Imports\ProductsImport;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Database\Seeder;
use Maatwebsite\Excel\Facades\Excel;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $this->call(ProductCategorySeeder::class);

        Excel::import(
            new ProductsImport,
            app_path('Modules/Product/Database/Data/products.xlsx'),
        );

        $this->generateProductsPerCategory();

        Excel::import(
            new ProductImagesImport,
            app_path('Modules/Product/Database/Data/product_images.xlsx'),
        );
    }

    /**
     * Create one published product for each product type a category's
     * description names, e.g. "covers Compact PLC CPU and Compact PLC with
     * Built-in I/O". Re-running updates the products by category and name.
     */
    private function generateProductsPerCategory(): void
    {
        $userId = User::query()->orderBy('id')->value('id');

        ProductCategory::query()->orderBy('sort_order')->each(function (ProductCategory $category) use ($userId): void {
            foreach ($this->productTypesFor($category) as $index => $productType) {
                $summary = "Buy {$productType} online at competitive prices. Part of our {$category->name} range.";

                Product::updateOrCreate(
                    ['category_id' => $category->id, 'name' => $productType],
                    [
                        'description' => "<p>The {$productType} is part of our {$category->name} range.</p><p>{$category->description}</p>",
                        'image' => config('misc.uploads.directories.products').'/product-placeholder.webp',
                        'specifications' => json_encode([
                            ['label' => 'Product Type', 'value' => $productType],
                            ['label' => 'Category', 'value' => $category->name],
                            ['label' => 'Condition', 'value' => 'New'],
                            ['label' => 'Warranty', 'value' => '12 months'],
                            ['label' => 'Datasheet', 'value' => 'Available on request'],
                        ]),
                        'sort_order' => $index + 1,
                        'is_featured' => $category->is_featured && $index === 0,
                        'seo_meta_title' => "{$productType} - {$category->name}",
                        'seo_meta_keywords' => implode(', ', [
                            strtolower($productType),
                            strtolower($productType).' price',
                            strtolower($productType).' supplier',
                        ]),
                        'seo_meta_description' => $summary,
                        'seo_og_title' => "{$productType} - {$category->name}",
                        'seo_og_description' => $summary,
                        'status' => ProductStatus::Published,
                        'published_at' => now(),
                        'published_by' => $userId,
                        'is_archive' => false,
                        'created_by' => $userId,
                        'updated_by' => $userId,
                    ],
                );
            }
        });
    }

    /**
     * The product types listed in the category description, falling back to
     * the category name when the description lists none.
     *
     * @return list<string>
     */
    private function productTypesFor(ProductCategory $category): array
    {
        $pattern = '/\b(?:covers|includes|covering|including)\s+(.+?)(?:\s+and similar|\s+and related|,\s*chosen)/';

        if (! preg_match($pattern, (string) $category->description, $matches)) {
            return [$category->name];
        }

        return array_values(array_filter(
            preg_split('/\s*,\s*|\s+and\s+/', $matches[1]),
            fn (string $productType): bool => $productType !== '',
        ));
    }
}
