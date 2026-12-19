<?php

use App\Models\User;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Services\ProductService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(['product.view', 'product.view-all', 'product.create', 'product.edit', 'product.delete', 'product.publish'])
        ->each(fn ($name) => Permission::firstOrCreate(['name' => $name]));
});

function createUserWithProductPermissions(): User
{
    $user = User::factory()->create();

    $role = Role::firstOrCreate(['name' => 'Product Manager Test Role']);
    $role->givePermissionTo(['product.view', 'product.view-all', 'product.create', 'product.edit', 'product.delete', 'product.publish']);
    $user->assignRole($role);

    return $user;
}

test('users without permission cannot access products', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('admin.products.index'))->assertForbidden();
});

test('storing a product uploads its single image', function () {
    Storage::fake('public');
    $this->actingAs(createUserWithProductPermissions());

    $this->post(route('admin.products.store'), [
        'name' => 'Imaged Product',
        'status' => 'draft',
        'image' => UploadedFile::fake()->image('cover.png'),
    ])->assertSessionHasNoErrors();

    $product = Product::where('name', 'Imaged Product')->firstOrFail();

    expect($product->image)->toStartWith('uploads/products/');
    Storage::disk('public')->assertExists($product->image);
});

test('storing a product rejects a non-image or oversized image', function (UploadedFile $file) {
    $this->actingAs(createUserWithProductPermissions());

    $this->post(route('admin.products.store'), [
        'name' => 'Bad Image Product',
        'status' => 'draft',
        'image' => $file,
    ])->assertSessionHasErrors('image');

    expect(Product::where('name', 'Bad Image Product')->exists())->toBeFalse();
})->with([
    'pdf' => fn () => UploadedFile::fake()->create('notes.pdf', 10, 'application/pdf'),
    'over 2 MB' => fn () => UploadedFile::fake()->image('huge.png')->size(3000),
]);

test('updating a product without a new image keeps the current one', function () {
    Storage::fake('public');
    $path = UploadedFile::fake()->image('keep.png')->store('uploads/products', 'public');
    $product = Product::factory()->create(['image' => $path]);
    $this->actingAs(createUserWithProductPermissions());

    $this->put(route('admin.products.update', $product), [
        'name' => 'Renamed',
        'status' => $product->status->value,
    ])->assertRedirect(route('admin.products.show', $product));

    expect($product->fresh()->image)->toBe($path);
    Storage::disk('public')->assertExists($path);
});

test('updating a product with a new image replaces the old file', function () {
    Storage::fake('public');
    $old = UploadedFile::fake()->image('old.png')->store('uploads/products', 'public');
    $product = Product::factory()->create(['image' => $old]);
    $this->actingAs(createUserWithProductPermissions());

    $this->put(route('admin.products.update', $product), [
        'name' => $product->name,
        'status' => $product->status->value,
        'image' => UploadedFile::fake()->image('new.png'),
    ])->assertRedirect(route('admin.products.show', $product));

    $product->refresh();

    expect($product->image)->not->toBe($old);
    Storage::disk('public')->assertMissing($old);
    Storage::disk('public')->assertExists($product->image);
});

test('the product resource exposes the image path and url', function () {
    $product = Product::factory()->create(['image' => 'uploads/products/cover.png']);
    $this->actingAs(createUserWithProductPermissions());

    $this->get(route('admin.products.show', $product))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('product.image', 'uploads/products/cover.png')
            ->where('product.image_url', fn (string $url) => str_ends_with($url, 'uploads/products/cover.png'))
            ->missing('product.images'));
});

test('force deleting a product removes its image and OG image files', function () {
    Storage::fake('public');
    $image = UploadedFile::fake()->image('cover.png')->store('uploads/products', 'public');
    $ogImage = UploadedFile::fake()->image('og.png')->store('uploads/products', 'public');
    $product = Product::factory()->create(['image' => $image, 'seo_og_image' => $ogImage]);

    app(ProductService::class)->forceDelete($product);

    expect(Product::withTrashed()->find($product->id))->toBeNull();
    Storage::disk('public')->assertMissing($image);
    Storage::disk('public')->assertMissing($ogImage);
});

test('product images are now a single column, with no product_images table', function () {
    expect(Schema::hasColumn('products', 'image'))->toBeTrue()
        ->and(Schema::hasTable('product_images'))->toBeFalse();
});

test('storing a product ignores any submitted price, since products no longer have one', function (mixed $price) {
    $user = createUserWithProductPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.products.store'), [
        'name' => 'Test Product',
        'status' => 'draft',
        'price' => $price,
    ]);

    $response->assertSessionHasNoErrors();
    expect(Product::where('name', 'Test Product')->firstOrFail()->getAttributes())->not->toHaveKey('price');
})->with([
    'valid amount' => ['349.99'],
    'non-numeric' => ['abc'],
    'negative' => [-1],
    'beyond decimal(15,2)' => ['10000000000000'],
]);

test('updating a product ignores any submitted price', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->create();
    $this->actingAs($user);

    $this->put(route('admin.products.update', $product), [
        'name' => 'Renamed Product',
        'status' => $product->status->value,
        'price' => '349.99',
    ])->assertRedirect(route('admin.products.show', $product));

    expect($product->fresh())
        ->name->toBe('Renamed Product')
        ->getAttributes()->not->toHaveKey('price');
});

test('a sort order beyond its ceiling is rejected', function () {
    $user = createUserWithProductPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.products.store'), [
        'name' => 'Test Product',
        'status' => 'draft',
        'sort_order' => '1000001',
    ]);

    $response->assertSessionHasErrors(['sort_order']);
});

test('a sort order within range is accepted', function () {
    $user = createUserWithProductPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.products.store'), [
        'name' => 'Test Product',
        'status' => 'draft',
        'sort_order' => '1000000',
    ]);

    $product = Product::where('name', 'Test Product')->first();

    $response->assertRedirect(route('admin.products.show', $product));
});

test('product resource exposes none of the removed fields, including price', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->create();
    $this->actingAs($user);

    $this->get(route('admin.products.show', $product))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->missing('product.price')
            ->missing('product.price_type')
            ->missing('product.fixed_price')
            ->missing('product.min_price')
            ->missing('product.max_price')
            ->missing('product.sku')
            ->missing('product.is_verified')
            ->missing('product.document_url')
        );
});

test('index exposes stats keyed by every ProductStatus value', function () {
    $user = createUserWithProductPermissions();
    Product::factory()->create(['status' => 'draft']);
    Product::factory()->count(2)->create(['status' => 'inactive']);
    $this->actingAs($user);

    $this->get(route('admin.products.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->has('stats')
            ->where('stats.draft', 1)
            ->where('stats.inactive', 2)
            ->where('stats.submitted', 0)
            ->where('stats.published', 0)
            ->missing('stats.processing')
            ->missing('stats.approved')
        );
});

test('index exposes the sort order for each product', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->create(['sort_order' => 7]);
    $this->actingAs($user);

    $response = $this->get(route('admin.products.index'));
    $response->assertOk();

    $data = collect($response->viewData('page')['props']['products']['data']);

    expect($data->firstWhere('id', $product->id)['sort_order'])->toBe(7);
});

test('index can be sorted by sort order in both directions', function () {
    $user = createUserWithProductPermissions();
    $second = Product::factory()->create(['sort_order' => 2]);
    $third = Product::factory()->create(['sort_order' => 3]);
    $first = Product::factory()->create(['sort_order' => 1]);
    $this->actingAs($user);

    $ascending = $this->get(route('admin.products.index', ['sort_by' => 'sort_order', 'sort_direction' => 'asc']));
    $ascending->assertOk();
    expect(collect($ascending->viewData('page')['props']['products']['data'])->pluck('id')->all())
        ->toBe([$first->id, $second->id, $third->id]);

    $descending = $this->get(route('admin.products.index', ['sort_by' => 'sort_order', 'sort_direction' => 'desc']));
    $descending->assertOk();
    expect(collect($descending->viewData('page')['props']['products']['data'])->pluck('id')->all())
        ->toBe([$third->id, $second->id, $first->id]);
});

test('publishing a submitted product changes its status to published', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->submitted()->create();
    $this->actingAs($user);

    $response = $this->post(route('admin.products.publish', $product));

    $response->assertRedirect();
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'status' => 'published',
    ]);
});

test('publishing an inactive product changes its status to published', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->create(['status' => 'inactive']);
    $this->actingAs($user);

    $response = $this->post(route('admin.products.publish', $product));

    $response->assertRedirect();
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'status' => 'published',
    ]);
});

test('publishing a draft product is rejected and leaves its status unchanged', function () {
    $user = createUserWithProductPermissions();
    $product = Product::factory()->create(['status' => 'draft']);
    $this->actingAs($user);

    $response = $this->post(route('admin.products.publish', $product));

    $response->assertRedirect();
    $response->assertSessionHas('error');
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'status' => 'draft',
    ]);
});

test('the product status enum offers only draft, submitted, published and inactive', function () {
    expect(array_column(ProductStatus::cases(), 'value'))->toBe(['draft', 'submitted', 'published', 'inactive']);
});

test('the create form receives only the remaining product statuses', function () {
    $user = createUserWithProductPermissions();
    $this->actingAs($user);

    $this->get(route('admin.products.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('statuses', ProductStatus::options()));
});

test('storing a product with a removed status is rejected', function (string $status) {
    $user = createUserWithProductPermissions();
    $this->actingAs($user);

    $this->post(route('admin.products.store'), [
        'name' => 'Test Product',
        'status' => $status,
    ])->assertSessionHasErrors('status');

    expect(Product::where('name', 'Test Product')->exists())->toBeFalse();
})->with(['processing', 'approved']);

test('product service archive sets status to inactive', function () {
    $product = Product::factory()->create(['status' => 'published']);
    $service = app(ProductService::class);

    $service->archive($product);

    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'status' => 'inactive',
    ]);
});

test('index filters the product list by status', function () {
    $user = createUserWithProductPermissions();
    Product::factory()->create(['status' => 'draft']);
    $inactive = Product::factory()->create(['status' => 'inactive']);
    $this->actingAs($user);

    $this->get(route('admin.products.index', ['status' => 'inactive']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('products.total', 1)
            ->where('products.data.0.id', $inactive->id)
        );
});

test('index filters the product list by featured status', function (string $featured, bool $expectFeatured) {
    $user = createUserWithProductPermissions();
    $featuredProduct = Product::factory()->create(['is_featured' => true]);
    $regularProduct = Product::factory()->create(['is_featured' => false]);
    $this->actingAs($user);

    $this->get(route('admin.products.index', ['featured' => $featured]))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('products.total', 1)
            ->where('products.data.0.id', $expectFeatured ? $featuredProduct->id : $regularProduct->id)
            ->where('filters.featured', $featured)
        );
})->with([
    'featured' => ['1', true],
    'not featured' => ['0', false],
]);
