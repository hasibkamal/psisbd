<?php

use App\Models\User;
use App\Modules\Product\Enums\ProductCategoryStatus;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Http\UploadedFile;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(['product.category.view', 'product.category.view-all', 'product.category.create', 'product.category.edit', 'product.category.delete'])
        ->each(fn ($name) => Permission::firstOrCreate(['name' => $name]));
});

function createUserWithProductCategoryPermissions(): User
{
    $user = User::factory()->create();

    $role = Role::firstOrCreate(['name' => 'Product Category Manager Test Role']);
    $role->givePermissionTo(['product.category.view', 'product.category.view-all', 'product.category.create', 'product.category.edit', 'product.category.delete']);
    $user->assignRole($role);

    return $user;
}

test('users without permission cannot access product categories', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('admin.product-categories.index'))->assertForbidden();
});

test('authenticated users can store a new category with an og image upload', function () {
    $user = createUserWithProductCategoryPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.product-categories.store'), [
        'name' => 'Test Category',
        'image' => UploadedFile::fake()->image('category.jpg'),
        'description' => 'A test category.',
        'status' => 'active',
        'is_featured' => false,
        'sort_order' => 0,
        'seo_og_image' => UploadedFile::fake()->image('og.jpg'),
    ]);

    $response->assertRedirect(route('admin.product-categories.index'));

    $category = ProductCategory::where('name', 'Test Category')->first();
    expect($category)->not->toBeNull();
    expect($category->seo_og_image)->not->toBeNull();
});

test('store category fails validation when seo_og_image is not an image', function () {
    $user = createUserWithProductCategoryPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.product-categories.store'), [
        'name' => 'Test Category',
        'image' => UploadedFile::fake()->image('category.jpg'),
        'description' => 'A test category.',
        'status' => 'active',
        'seo_og_image' => UploadedFile::fake()->create('not-an-image.pdf', 100),
    ]);

    $response->assertSessionHasErrors('seo_og_image');
});

test('updating a category without a new image or og image keeps the existing files', function () {
    $user = createUserWithProductCategoryPermissions();
    $category = ProductCategory::factory()->create([
        'name' => 'Old Name',
        'image' => 'uploads/product-categories/existing.jpg',
        'seo_og_image' => 'uploads/product-categories/existing-og.jpg',
    ]);
    $this->actingAs($user);

    $response = $this->put(route('admin.product-categories.update', $category), [
        'name' => 'New Name',
        'description' => $category->description,
        'is_featured' => false,
        'sort_order' => 0,
    ]);

    $response->assertRedirect(route('admin.product-categories.index'));
    $this->assertDatabaseHas('product_categories', [
        'id' => $category->id,
        'name' => 'New Name',
        'image' => 'uploads/product-categories/existing.jpg',
        'seo_og_image' => 'uploads/product-categories/existing-og.jpg',
    ]);
});

test('updating a category without changing the name or sending a slug does not null out the slug', function () {
    $user = createUserWithProductCategoryPermissions();
    $category = ProductCategory::factory()->create(['name' => 'Stable Name']);
    $this->actingAs($user);

    $response = $this->put(route('admin.product-categories.update', $category), [
        'name' => $category->name,
        'description' => $category->description,
        'status' => $category->status->value,
    ]);

    $response->assertRedirect(route('admin.product-categories.index'));
    $this->assertDatabaseHas('product_categories', [
        'id' => $category->id,
        'slug' => 'stable-name',
    ]);
});

test('create and edit pages receive category statuses from enum', function () {
    $user = createUserWithProductCategoryPermissions();
    $category = ProductCategory::factory()->create();
    $this->actingAs($user);

    $expected = ProductCategoryStatus::options();

    $this->get(route('admin.product-categories.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('statuses', $expected));

    $this->get(route('admin.product-categories.edit', $category))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->where('statuses', $expected));
});

test('edit page receives the category as a plain array, not a wrapped resource response', function () {
    $user = createUserWithProductCategoryPermissions();
    $category = ProductCategory::factory()->create();
    $this->actingAs($user);

    $this->get(route('admin.product-categories.edit', $category))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->missing('departments')
            ->where('category.name', $category->name)
        );
});

test('store category fails validation when status is not a configured value', function () {
    $user = createUserWithProductCategoryPermissions();
    $this->actingAs($user);

    $response = $this->post(route('admin.product-categories.store'), [
        'name' => 'Test Category',
        'image' => UploadedFile::fake()->image('category.jpg'),
        'description' => 'A test category.',
        'status' => 'pending',
    ]);

    $response->assertSessionHasErrors('status');
});

test('updating a category persists the selected status from config', function () {
    $user = createUserWithProductCategoryPermissions();
    $category = ProductCategory::factory()->create(['status' => 'inactive']);
    $this->actingAs($user);

    $response = $this->put(route('admin.product-categories.update', $category), [
        'name' => $category->name,
        'description' => $category->description,
        'status' => 'active',
    ]);

    $response->assertRedirect(route('admin.product-categories.index'));
    $this->assertDatabaseHas('product_categories', [
        'id' => $category->id,
        'status' => 'active',
    ]);
});

test('product categories list can be filtered by status', function () {
    $this->actingAs(createUserWithProductCategoryPermissions());

    $active = ProductCategory::factory()->create(['status' => ProductCategoryStatus::Active->value]);
    $inactive = ProductCategory::factory()->create(['status' => ProductCategoryStatus::Inactive->value]);

    $this->get(route('admin.product-categories.index', ['active' => '1']))
        ->assertInertia(fn ($page) => $page
            ->has('categories.data', 1)
            ->where('categories.data.0.id', $active->id)
        );

    $this->get(route('admin.product-categories.index', ['active' => '0']))
        ->assertInertia(fn ($page) => $page
            ->has('categories.data', 1)
            ->where('categories.data.0.id', $inactive->id)
        );
});

test('product categories list can be filtered by featured', function () {
    $this->actingAs(createUserWithProductCategoryPermissions());

    $featured = ProductCategory::factory()->create(['is_featured' => true]);
    $notFeatured = ProductCategory::factory()->create(['is_featured' => false]);

    $this->get(route('admin.product-categories.index', ['featured' => '1']))
        ->assertInertia(fn ($page) => $page
            ->has('categories.data', 1)
            ->where('categories.data.0.id', $featured->id)
        );

    $this->get(route('admin.product-categories.index', ['featured' => '0']))
        ->assertInertia(fn ($page) => $page
            ->has('categories.data', 1)
            ->where('categories.data.0.id', $notFeatured->id)
        );
});

test('product categories list can be sorted by sort order and exposes it', function () {
    $this->actingAs(createUserWithProductCategoryPermissions());

    $second = ProductCategory::factory()->create(['sort_order' => 20]);
    $first = ProductCategory::factory()->create(['sort_order' => 10]);

    $this->get(route('admin.product-categories.index', ['sort_by' => 'sort_order', 'sort_direction' => 'asc']))
        ->assertInertia(fn ($page) => $page
            ->where('categories.data.0.id', $first->id)
            ->where('categories.data.0.sort_order', 10)
            ->where('categories.data.1.id', $second->id)
        );
});

test('product categories list is sorted by sort order ascending by default', function () {
    $this->actingAs(createUserWithProductCategoryPermissions());

    $third = ProductCategory::factory()->create(['sort_order' => 30]);
    $first = ProductCategory::factory()->create(['sort_order' => 1]);
    $second = ProductCategory::factory()->create(['sort_order' => 15]);

    $this->get(route('admin.product-categories.index'))
        ->assertInertia(fn ($page) => $page
            ->where('categories.data.0.id', $first->id)
            ->where('categories.data.1.id', $second->id)
            ->where('categories.data.2.id', $third->id)
            ->where('filters.sort_by', 'sort_order')
            ->where('filters.sort_direction', 'asc')
        );
});
