<?php

use App\Modules\Product\Database\Seeders\ProductCategorySeeder;
use App\Modules\Product\Database\Seeders\ProductSeeder;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;

test('product category seeder loads categories', function () {
    $this->seed(ProductCategorySeeder::class);

    $category = ProductCategory::where('slug', 'compact-plc')->first();

    expect(ProductCategory::count())->toBe(139)
        ->and($category)->not->toBeNull();
});

test('product seeder generates published products for every category', function () {
    $this->seed(ProductSeeder::class);

    expect(ProductCategory::count())->toBe(139)
        ->and(ProductCategory::whereDoesntHave('products')->count())->toBe(0)
        ->and(Product::where('status', '!=', ProductStatus::Published->value)->count())->toBe(0);

    $category = ProductCategory::where('slug', 'gearboxes-gearmotors')->firstOrFail();

    expect($category->products()->orderBy('sort_order')->pluck('name')->all())
        ->toBe(['Helical Gearbox', 'Worm Gearbox', 'Bevel Helical Gearbox']);

    $product = $category->products()->where('name', 'Worm Gearbox')->firstOrFail();

    expect($product->slug)->toBe('worm-gearbox')
        ->and($product->image)->toBe('uploads/products/product-placeholder.webp')
        ->and(json_decode($product->specifications, true))->toContain(['label' => 'Category', 'value' => 'Gearboxes & Gearmotors']);
});

test('product seeder can run twice without duplicating products', function () {
    $this->seed(ProductSeeder::class);
    $count = Product::count();

    $this->seed(ProductSeeder::class);

    expect(Product::count())->toBe($count);
});
