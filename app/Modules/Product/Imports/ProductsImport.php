<?php

namespace App\Modules\Product\Imports;

use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class ProductsImport implements ToCollection, WithHeadingRow
{
    public function __construct() {}

    public function collection(Collection $collection): void
    {
        $categoriesBySlug = ProductCategory::all()->keyBy('slug');

        foreach ($collection as $row) {
            $category = $categoriesBySlug[$row['category_slug']] ?? null;

            if ($category === null) {
                continue;
            }

            Product::updateOrCreate(
                ['slug' => $row['slug']],
                [
                    'category_id' => $category->id,
                    'name' => $row['name'],
                    'description' => $row['description'] ?? null,
                    'specifications' => $row['specifications'] ?? null,
                    'is_featured' => (bool) $row['is_featured'],
                    'sort_order' => (int) $row['sort_order'],
                    'seo_meta_title' => $row['seo_meta_title'],
                    'seo_meta_keywords' => $row['seo_meta_keywords'],
                    'seo_meta_description' => $row['seo_meta_description'],
                    'seo_og_title' => $row['seo_meta_title'],
                    'seo_og_description' => $row['seo_meta_description'],
                    'status' => ProductStatus::Published->value,
                    'created_by' => 1,
                    'updated_by' => 1,
                ],
            );
        }
    }
}
