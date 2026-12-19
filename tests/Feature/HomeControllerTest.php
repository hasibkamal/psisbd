<?php

use App\Modules\CMS\Models\Slider;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Inertia\Testing\AssertableInertia;

test('home page renders real categories and sliders via inertia props', function () {
    ProductCategory::factory()->create([
        'name' => 'Phones',
    ]);
    Slider::factory()->active()->create(['title' => 'Summer Sale']);
    Slider::factory()->inactive()->create(['title' => 'Hidden Slide']);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) {
        $props = $page->toArray()['props'];

        expect($props['sliders'])->toHaveCount(1);
        expect($props['sliders'][0]['title'])->toBe('Summer Sale');

        expect($props)->not->toHaveKeys(['departments', 'featuredBrands', 'departmentMenu']);

        expect($props['categories'])->toHaveCount(1);
        expect($props['categories'][0]['name'])->toBe('Phones');
        expect($props['categories'][0])->not->toHaveKey('children');
    });
});

test('home page excludes inactive categories', function () {
    ProductCategory::factory()->create([
        'status' => 'active',
    ]);
    ProductCategory::factory()->create([
        'status' => 'inactive',
    ]);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) {
        $props = $page->toArray()['props'];

        expect($props['categories'])->toHaveCount(1);
    });
});

test('home page passes featured products and per-category products via inertia props', function () {
    $category = ProductCategory::factory()->create();

    $featured = Product::factory()->featured()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Published,
        'name' => 'Featured Widget',
    ]);
    $featured->update(['image' => 'uploads/products/featured.jpg']);

    $categoryProduct = Product::factory()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Published,
        'is_featured' => false,
        'name' => 'Category Widget',
    ]);

    Product::factory()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Draft,
        'is_featured' => false,
        'name' => 'Draft Widget',
    ]);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) use ($categoryProduct) {
        $props = $page->toArray()['props'];

        expect($props['featuredProducts'])->toHaveCount(1);
        expect($props['featuredProducts'][0]['title'])->toBe('Featured Widget');
        expect($props['featuredProducts'][0]['image'])->toContain('uploads/products/featured.jpg');

        $categoryProducts = $props['categories'][0]['products'];
        expect($categoryProducts)->toHaveCount(2);
        expect(collect($categoryProducts)->pluck('id'))
            ->toContain($categoryProduct->id);
    });
});

test('home page featured products no longer carry a price', function () {
    $priced = Product::factory()->featured()->create(['status' => ProductStatus::Published]);
    $unpriced = Product::factory()->featured()->create(['status' => ProductStatus::Published]);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) use ($priced, $unpriced) {
        $products = collect($page->toArray()['props']['featuredProducts'])->keyBy('id');

        expect($products[$priced->id])->not->toHaveKeys(['price', 'price_type', 'fixed_price', 'min_price', 'max_price'])
            ->and($products[$unpriced->id])->not->toHaveKey('price');
    });
});

test('home page passes category image url, or null when the category has no image', function () {
    $withImage = ProductCategory::factory()->create([
        'image' => 'categories/phones.png',
    ]);
    $withoutImage = ProductCategory::factory()->create([
        'image' => null,
    ]);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) use ($withImage, $withoutImage) {
        $categories = collect($page->toArray()['props']['categories'])->keyBy('id');

        expect($categories[$withImage->id]['image'])->toContain('categories/phones.png');
        expect($categories[$withoutImage->id]['image'])->toBeNull();
    });
});

test('home page category menu lists categories by sort order ascending', function () {
    ProductCategory::factory()->create(['name' => 'Third', 'sort_order' => 30]);
    ProductCategory::factory()->create(['name' => 'First', 'sort_order' => 1]);
    ProductCategory::factory()->create(['name' => 'Second', 'sort_order' => 15]);

    $this->get(route('cms.index'))
        ->assertOk()
        ->assertInertia(function (AssertableInertia $page) {
            expect(collect($page->toArray()['props']['categories'])->pluck('name')->all())
                ->toBe(['First', 'Second', 'Third']);
        });
});
