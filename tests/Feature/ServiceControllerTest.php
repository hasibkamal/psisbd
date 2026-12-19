<?php

use App\Models\User;
use App\Modules\Auth\Enums\PermissionEnum;
use App\Modules\Product\Enums\ProductPermission;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Service;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(servicePermissions())->each(fn (string $name) => Permission::firstOrCreate(['name' => $name]));
});

/**
 * @return list<string>
 */
function servicePermissions(): array
{
    return [
        ProductPermission::ServiceView->value,
        ProductPermission::ServiceViewAll->value,
        ProductPermission::ServiceCreate->value,
        ProductPermission::ServiceEdit->value,
        ProductPermission::ServiceDelete->value,
        ProductPermission::ServicePublish->value,
    ];
}

function serviceManager(): User
{
    $user = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Service Manager Test Role']);
    $role->givePermissionTo(servicePermissions());
    $user->assignRole($role);

    return $user;
}

test('the services table has the expected columns', function () {
    expect(Schema::hasColumns('services', [
        'id', 'name', 'slug', 'description', 'image',
        'sort_order', 'is_featured', 'published_at', 'published_by',
        'seo_meta_title', 'seo_og_image', 'status', 'is_archive', 'created_by', 'updated_by', 'deleted_at',
    ]))->toBeTrue();
});

test('service permissions are registered for the admin roles', function () {
    expect(PermissionEnum::all())->toContain(...servicePermissions());
});

test('users without permission cannot access services', function () {
    $service = Service::factory()->create();
    $this->actingAs(User::factory()->create());

    $this->get(route('admin.services.index'))->assertForbidden();
    $this->get(route('admin.services.create'))->assertForbidden();
    $this->get(route('admin.services.show', $service))->assertForbidden();
    $this->post(route('admin.services.store'), ['name' => 'X', 'status' => 'draft'])->assertForbidden();
    $this->delete(route('admin.services.destroy', $service))->assertForbidden();
});

test('index lists non-archived services with stats and filters', function () {
    $match = Service::factory()->create(['name' => 'Factory layout review', 'status' => 'draft']);
    Service::factory()->create(['name' => 'Energy audit', 'status' => 'published']);
    Service::factory()->create(['name' => 'Archived layout review', 'is_archive' => true]);
    $this->actingAs(serviceManager());

    $this->get(route('admin.services.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/services/Index', false)
            ->where('services.total', 2)
            ->where('stats.draft', 1)
            ->where('stats.published', 1)
            ->missing('categories')
            ->has('statuses', 4)
        );

    $this->get(route('admin.services.index', ['search' => 'layout']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('services.total', 1)
            ->where('services.data.0.id', $match->id)
            ->where('filters.search', 'layout')
        );
});

test('index sorts by sort order with unordered services last, and ignores price and unknown sort columns', function () {
    $first = Service::factory()->create(['sort_order' => 1]);
    $second = Service::factory()->create(['sort_order' => 5]);
    $unordered = Service::factory()->create(['sort_order' => null]);
    $this->actingAs(serviceManager());

    $this->get(route('admin.services.index', ['sort_by' => 'sort_order', 'sort_direction' => 'asc']))
        ->assertInertia(fn ($page) => $page
            ->where('services.data.0.id', $first->id)
            ->where('services.data.1.id', $second->id)
            ->where('services.data.2.id', $unordered->id)
        );

    $this->get(route('admin.services.index', ['sort_by' => 'price', 'sort_direction' => 'asc']))
        ->assertOk();

    $this->get(route('admin.services.index', ['sort_by' => 'password; drop table', 'sort_direction' => 'asc']))
        ->assertOk();
});

test('storing a service saves its fields, image and slug', function () {
    Storage::fake('public');
    $this->actingAs(serviceManager());

    $this->post(route('admin.services.store'), [
        'name' => 'Plant Safety Review',
        'description' => '<p>On-site review.</p>',
        'sort_order' => '3',
        'is_featured' => '1',
        'status' => 'draft',
        'image' => UploadedFile::fake()->image('cover.png'),
    ])->assertSessionHasNoErrors();

    $service = Service::sole();

    expect($service)
        ->name->toBe('Plant Safety Review')
        ->slug->toBe('plant-safety-review')
        ->sort_order->toBe(3)
        ->is_featured->toBeTrue()
        ->status->toBe(ServiceStatus::Draft)
        ->published_at->toBeNull();

    Storage::disk('public')->assertExists($service->image);
    expect($service->image)->toStartWith('uploads/services/');
});

test('storing a service redirects to its page', function () {
    $this->actingAs(serviceManager());

    $response = $this->post(route('admin.services.store'), ['name' => 'Quick Call', 'status' => 'draft']);

    $response->assertRedirect(route('admin.services.show', Service::sole()));
});

test('storing a published service stamps who published it and when', function () {
    $user = serviceManager();
    $this->actingAs($user);

    $this->post(route('admin.services.store'), ['name' => 'Live Now', 'status' => 'published'])
        ->assertSessionHasNoErrors();

    expect(Service::sole())
        ->published_at->not->toBeNull()
        ->published_by->toBe($user->id);
});

test('storing a service validates its fields', function (array $payload, string $field) {
    $this->actingAs(serviceManager());

    $this->post(route('admin.services.store'), [...['name' => 'Valid', 'status' => 'draft'], ...$payload])
        ->assertSessionHasErrors($field);

    expect(Service::count())->toBe(0);
})->with([
    'missing name' => [['name' => ''], 'name'],
    'unknown status' => [['status' => 'approved'], 'status'],
    'non-image file' => [['image' => UploadedFile::fake()->create('notes.pdf', 10, 'application/pdf')], 'image'],
    'sort order beyond its ceiling' => [['sort_order' => 1000001], 'sort_order'],
]);

test('show and edit pages render the service', function () {
    $service = Service::factory()->create();
    $this->actingAs(serviceManager());

    $this->get(route('admin.services.show', $service))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/services/Show', false)
            ->where('service.id', $service->id)
            ->missing('service.price')
            ->missing('service.duration_minutes')
        );

    $this->get(route('admin.services.edit', $service))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/services/Edit', false)
            ->where('service.id', $service->id)
            ->missing('categories')
            ->has('statuses', 4)
        );
});

test('updating a service changes its fields and replaces the image', function () {
    Storage::fake('public');
    $old = UploadedFile::fake()->image('old.png')->store('uploads/services', 'public');
    $service = Service::factory()->create(['name' => 'Old Name', 'image' => $old, 'status' => 'draft']);
    $this->actingAs(serviceManager());

    $this->put(route('admin.services.update', $service), [
        'name' => 'New Name',
        'status' => 'inactive',
        'image' => UploadedFile::fake()->image('new.png'),
    ])->assertRedirect(route('admin.services.show', $service));

    $service->refresh();

    expect($service)
        ->name->toBe('New Name')
        ->slug->toBe('new-name')
        ->status->toBe(ServiceStatus::Inactive);

    Storage::disk('public')->assertMissing($old);
    Storage::disk('public')->assertExists($service->image);
});

test('updating a service without a new image keeps the current one', function () {
    $service = Service::factory()->create(['image' => 'uploads/services/keep.png']);
    $this->actingAs(serviceManager());

    $this->put(route('admin.services.update', $service), ['name' => $service->name, 'status' => 'draft'])
        ->assertSessionHasNoErrors();

    expect($service->fresh()->image)->toBe('uploads/services/keep.png');
});

test('a service can keep its own slug on update but not take another one', function () {
    $other = Service::factory()->create(['name' => 'Taken Slug']);
    $service = Service::factory()->create();
    $this->actingAs(serviceManager());

    $this->put(route('admin.services.update', $service), ['name' => $service->name, 'slug' => $service->slug, 'status' => 'draft'])
        ->assertSessionHasNoErrors();

    $this->put(route('admin.services.update', $service), ['name' => $service->name, 'slug' => $other->slug, 'status' => 'draft'])
        ->assertSessionHasErrors('slug');
});

test('deleting a service soft deletes it', function () {
    $service = Service::factory()->create();
    $this->actingAs(serviceManager());

    $this->delete(route('admin.services.destroy', $service))
        ->assertRedirect(route('admin.services.index'));

    $this->assertSoftDeleted($service);
});

test('publishing a submitted or inactive service publishes it and stamps the publisher', function (string $status) {
    $user = serviceManager();
    $service = Service::factory()->create(['status' => $status]);
    $this->actingAs($user);

    $this->post(route('admin.services.publish', $service))->assertRedirect();

    expect($service->fresh())
        ->status->toBe(ServiceStatus::Published)
        ->published_by->toBe($user->id)
        ->published_at->not->toBeNull();
})->with(['submitted', 'inactive']);

test('publishing a draft service is rejected', function () {
    $service = Service::factory()->draft()->create();
    $this->actingAs(serviceManager());

    $this->post(route('admin.services.publish', $service))
        ->assertRedirect()
        ->assertSessionHas('error');

    expect($service->fresh()->status)->toBe(ServiceStatus::Draft);
});

test('toggling featured flips the flag', function () {
    $service = Service::factory()->create(['is_featured' => false]);
    $this->actingAs(serviceManager());

    $this->post(route('admin.services.toggle-featured', $service))->assertRedirect();
    expect($service->fresh()->is_featured)->toBeTrue();

    $this->post(route('admin.services.toggle-featured', $service))->assertRedirect();
    expect($service->fresh()->is_featured)->toBeFalse();
});

test('force deleting a service removes its stored images', function () {
    Storage::fake('public');
    $image = UploadedFile::fake()->image('a.png')->store('uploads/services', 'public');
    $ogImage = UploadedFile::fake()->image('b.png')->store('uploads/services', 'public');
    $service = Service::factory()->create(['image' => $image, 'seo_og_image' => $ogImage]);

    $service->forceDelete();

    Storage::disk('public')->assertMissing([$image, $ogImage]);
});

test('services no longer have a price', function () {
    expect(Schema::hasColumn('services', 'price'))->toBeFalse();

    $this->actingAs(serviceManager());

    $this->post(route('admin.services.store'), ['name' => 'Priced Attempt', 'status' => 'draft', 'price' => '999'])
        ->assertSessionHasNoErrors();

    expect(Service::sole()->getAttributes())->not->toHaveKey('price');
});
