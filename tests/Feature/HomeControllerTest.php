<?php

use App\Modules\CMS\Models\Slider;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Inertia\Testing\AssertableInertia;

test('home page renders active sliders via inertia props and no category showcase', function () {
    Slider::factory()->active()->create(['title' => 'Summer Sale']);
    Slider::factory()->inactive()->create(['title' => 'Hidden Slide']);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) {
        $props = $page->toArray()['props'];

        expect($props['sliders'])->toHaveCount(1);
        expect($props['sliders'][0]['title'])->toBe('Summer Sale');

        expect($props)->not->toHaveKeys(['categories', 'departments', 'featuredBrands', 'departmentMenu']);
    });
});

test('home page passes only published featured products via inertia props', function () {
    $category = ProductCategory::factory()->create();

    $featured = Product::factory()->featured()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Published,
        'name' => 'Featured Widget',
    ]);
    $featured->update(['image' => 'uploads/products/featured.jpg']);

    Product::factory()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Published,
        'is_featured' => false,
        'name' => 'Category Widget',
    ]);

    Product::factory()->featured()->create([
        'category_id' => $category->id,
        'status' => ProductStatus::Draft,
        'name' => 'Draft Widget',
    ]);

    $response = $this->get(route('cms.index'));

    $response->assertOk();
    $response->assertInertia(function (AssertableInertia $page) {
        $props = $page->toArray()['props'];

        expect($props['featuredProducts'])->toHaveCount(1);
        expect($props['featuredProducts'][0]['title'])->toBe('Featured Widget');
        expect($props['featuredProducts'][0]['image'])->toContain('uploads/products/featured.jpg');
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

test('home page category menu excludes inactive categories', function () {
    ProductCategory::factory()->create(['status' => 'active']);
    ProductCategory::factory()->create(['status' => 'inactive']);

    $this->get(route('cms.index'))
        ->assertOk()
        ->assertInertia(function (AssertableInertia $page) {
            expect($page->toArray()['props']['categoryMenu'])->toHaveCount(1);
        });
});

test('home page category menu lists categories by sort order ascending', function () {
    ProductCategory::factory()->create(['name' => 'Third', 'sort_order' => 30]);
    ProductCategory::factory()->create(['name' => 'First', 'sort_order' => 1]);
    ProductCategory::factory()->create(['name' => 'Second', 'sort_order' => 15]);

    $this->get(route('cms.index'))
        ->assertOk()
        ->assertInertia(function (AssertableInertia $page) {
            expect(collect($page->toArray()['props']['categoryMenu'])->pluck('name')->all())
                ->toBe(['First', 'Second', 'Third']);
        });
});
