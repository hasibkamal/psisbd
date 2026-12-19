<?php

namespace App\Modules\Product\Imports;

use App\Modules\Product\Enums\ProductCategoryStatus;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class ProductCategoriesImport implements ToCollection, WithHeadingRow
{
    public function __construct() {}

    public function collection(Collection $collection): void
    {
        foreach ($collection as $row) {
            ProductCategory::updateOrCreate(
                ['slug' => $row['slug']],
                [
                    'name' => $row['name'],
                    'description' => $row['description'],
                    'image' => config('misc.uploads.directories.product_categories').'/'.$row['image'],
                    'is_featured' => (bool) $row['is_featured'],
                    'sort_order' => (int) $row['sort_order'],
                    'seo_meta_title' => $row['seo_meta_title'],
                    'seo_meta_keywords' => $row['seo_meta_keywords'],
                    'seo_meta_description' => $row['seo_meta_description'],
                    'seo_og_title' => $row['seo_meta_title'],
                    'seo_og_description' => $row['seo_meta_description'],
                    'seo_og_image' => $row['image'],
                    'status' => ProductCategoryStatus::Active->value,
                    'created_by' => 1,
                    'updated_by' => 1,
                ],
            );
        }
    }
}
