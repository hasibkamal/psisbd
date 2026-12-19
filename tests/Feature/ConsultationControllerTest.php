<?php

use App\Models\User;
use App\Modules\Auth\Enums\PermissionEnum;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Enums\ProductPermission;
use App\Modules\Product\Models\Consultation;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(consultationPermissions())->each(fn (string $name) => Permission::firstOrCreate(['name' => $name]));
});

/**
 * @return list<string>
 */
function consultationPermissions(): array
{
    return [
        ProductPermission::ConsultationView->value,
        ProductPermission::ConsultationViewAll->value,
        ProductPermission::ConsultationCreate->value,
        ProductPermission::ConsultationEdit->value,
        ProductPermission::ConsultationDelete->value,
        ProductPermission::ConsultationPublish->value,
    ];
}

function consultationManager(): User
{
    $user = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Consultation Manager Test Role']);
    $role->givePermissionTo(consultationPermissions());
    $user->assignRole($role);

    return $user;
}

test('the consultations table has the expected columns', function () {
    expect(Schema::hasColumns('consultations', [
        'id', 'name', 'slug', 'description', 'image',
        'sort_order', 'is_featured', 'published_at', 'published_by',
        'seo_meta_title', 'seo_og_image', 'status', 'is_archive', 'created_by', 'updated_by', 'deleted_at',
    ]))->toBeTrue();
});

test('consultation permissions are registered for the admin roles', function () {
    expect(PermissionEnum::all())->toContain(...consultationPermissions());
});

test('users without permission cannot access consultations', function () {
    $consultation = Consultation::factory()->create();
    $this->actingAs(User::factory()->create());

    $this->get(route('admin.consultations.index'))->assertForbidden();
    $this->get(route('admin.consultations.create'))->assertForbidden();
    $this->get(route('admin.consultations.show', $consultation))->assertForbidden();
    $this->post(route('admin.consultations.store'), ['name' => 'X', 'status' => 'draft'])->assertForbidden();
    $this->delete(route('admin.consultations.destroy', $consultation))->assertForbidden();
});

test('index lists non-archived consultations with stats and filters', function () {
    $match = Consultation::factory()->create(['name' => 'Factory layout review', 'status' => 'draft']);
    Consultation::factory()->create(['name' => 'Energy audit', 'status' => 'published']);
    Consultation::factory()->create(['name' => 'Archived layout review', 'is_archive' => true]);
    $this->actingAs(consultationManager());

    $this->get(route('admin.consultations.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/consultations/Index', false)
            ->where('consultations.total', 2)
            ->where('stats.draft', 1)
            ->where('stats.published', 1)
            ->missing('categories')
            ->has('statuses', 4)
        );

    $this->get(route('admin.consultations.index', ['search' => 'layout']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->where('consultations.total', 1)
            ->where('consultations.data.0.id', $match->id)
            ->where('filters.search', 'layout')
        );
});

test('index sorts by sort order with unordered consultations last, and ignores price and unknown sort columns', function () {
    $first = Consultation::factory()->create(['sort_order' => 1]);
    $second = Consultation::factory()->create(['sort_order' => 5]);
    $unordered = Consultation::factory()->create(['sort_order' => null]);
    $this->actingAs(consultationManager());

    $this->get(route('admin.consultations.index', ['sort_by' => 'sort_order', 'sort_direction' => 'asc']))
        ->assertInertia(fn ($page) => $page
            ->where('consultations.data.0.id', $first->id)
            ->where('consultations.data.1.id', $second->id)
            ->where('consultations.data.2.id', $unordered->id)
        );

    $this->get(route('admin.consultations.index', ['sort_by' => 'price', 'sort_direction' => 'asc']))
        ->assertOk();

    $this->get(route('admin.consultations.index', ['sort_by' => 'password; drop table', 'sort_direction' => 'asc']))
        ->assertOk();
});

test('storing a consultation saves its fields, image and slug', function () {
    Storage::fake('public');
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.store'), [
        'name' => 'Plant Safety Review',
        'description' => '<p>On-site review.</p>',
        'sort_order' => '3',
        'is_featured' => '1',
        'status' => 'draft',
        'image' => UploadedFile::fake()->image('cover.png'),
    ])->assertSessionHasNoErrors();

    $consultation = Consultation::sole();

    expect($consultation)
        ->name->toBe('Plant Safety Review')
        ->slug->toBe('plant-safety-review')
        ->sort_order->toBe(3)
        ->is_featured->toBeTrue()
        ->status->toBe(ConsultationStatus::Draft)
        ->published_at->toBeNull();

    Storage::disk('public')->assertExists($consultation->image);
    expect($consultation->image)->toStartWith('uploads/consultations/');
});

test('storing a consultation redirects to its page', function () {
    $this->actingAs(consultationManager());

    $response = $this->post(route('admin.consultations.store'), ['name' => 'Quick Call', 'status' => 'draft']);

    $response->assertRedirect(route('admin.consultations.show', Consultation::sole()));
});

test('storing a published consultation stamps who published it and when', function () {
    $user = consultationManager();
    $this->actingAs($user);

    $this->post(route('admin.consultations.store'), ['name' => 'Live Now', 'status' => 'published'])
        ->assertSessionHasNoErrors();

    expect(Consultation::sole())
        ->published_at->not->toBeNull()
        ->published_by->toBe($user->id);
});

test('storing a consultation validates its fields', function (array $payload, string $field) {
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.store'), [...['name' => 'Valid', 'status' => 'draft'], ...$payload])
        ->assertSessionHasErrors($field);

    expect(Consultation::count())->toBe(0);
})->with([
    'missing name' => [['name' => ''], 'name'],
    'unknown status' => [['status' => 'approved'], 'status'],
    'non-image file' => [['image' => UploadedFile::fake()->create('notes.pdf', 10, 'application/pdf')], 'image'],
    'sort order beyond its ceiling' => [['sort_order' => 1000001], 'sort_order'],
]);

test('show and edit pages render the consultation', function () {
    $consultation = Consultation::factory()->create();
    $this->actingAs(consultationManager());

    $this->get(route('admin.consultations.show', $consultation))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/consultations/Show', false)
            ->where('consultation.id', $consultation->id)
            ->missing('consultation.price')
            ->missing('consultation.duration_minutes')
        );

    $this->get(route('admin.consultations.edit', $consultation))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('Product/Admin/consultations/Edit', false)
            ->where('consultation.id', $consultation->id)
            ->missing('categories')
            ->has('statuses', 4)
        );
});

test('updating a consultation changes its fields and replaces the image', function () {
    Storage::fake('public');
    $old = UploadedFile::fake()->image('old.png')->store('uploads/consultations', 'public');
    $consultation = Consultation::factory()->create(['name' => 'Old Name', 'image' => $old, 'status' => 'draft']);
    $this->actingAs(consultationManager());

    $this->put(route('admin.consultations.update', $consultation), [
        'name' => 'New Name',
        'status' => 'inactive',
        'image' => UploadedFile::fake()->image('new.png'),
    ])->assertRedirect(route('admin.consultations.show', $consultation));

    $consultation->refresh();

    expect($consultation)
        ->name->toBe('New Name')
        ->slug->toBe('new-name')
        ->status->toBe(ConsultationStatus::Inactive);

    Storage::disk('public')->assertMissing($old);
    Storage::disk('public')->assertExists($consultation->image);
});

test('updating a consultation without a new image keeps the current one', function () {
    $consultation = Consultation::factory()->create(['image' => 'uploads/consultations/keep.png']);
    $this->actingAs(consultationManager());

    $this->put(route('admin.consultations.update', $consultation), ['name' => $consultation->name, 'status' => 'draft'])
        ->assertSessionHasNoErrors();

    expect($consultation->fresh()->image)->toBe('uploads/consultations/keep.png');
});

test('a consultation can keep its own slug on update but not take another one', function () {
    $other = Consultation::factory()->create(['name' => 'Taken Slug']);
    $consultation = Consultation::factory()->create();
    $this->actingAs(consultationManager());

    $this->put(route('admin.consultations.update', $consultation), ['name' => $consultation->name, 'slug' => $consultation->slug, 'status' => 'draft'])
        ->assertSessionHasNoErrors();

    $this->put(route('admin.consultations.update', $consultation), ['name' => $consultation->name, 'slug' => $other->slug, 'status' => 'draft'])
        ->assertSessionHasErrors('slug');
});

test('deleting a consultation soft deletes it', function () {
    $consultation = Consultation::factory()->create();
    $this->actingAs(consultationManager());

    $this->delete(route('admin.consultations.destroy', $consultation))
        ->assertRedirect(route('admin.consultations.index'));

    $this->assertSoftDeleted($consultation);
});

test('publishing a submitted or inactive consultation publishes it and stamps the publisher', function (string $status) {
    $user = consultationManager();
    $consultation = Consultation::factory()->create(['status' => $status]);
    $this->actingAs($user);

    $this->post(route('admin.consultations.publish', $consultation))->assertRedirect();

    expect($consultation->fresh())
        ->status->toBe(ConsultationStatus::Published)
        ->published_by->toBe($user->id)
        ->published_at->not->toBeNull();
})->with(['submitted', 'inactive']);

test('publishing a draft consultation is rejected', function () {
    $consultation = Consultation::factory()->draft()->create();
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.publish', $consultation))
        ->assertRedirect()
        ->assertSessionHas('error');

    expect($consultation->fresh()->status)->toBe(ConsultationStatus::Draft);
});

test('toggling featured flips the flag', function () {
    $consultation = Consultation::factory()->create(['is_featured' => false]);
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.toggle-featured', $consultation))->assertRedirect();
    expect($consultation->fresh()->is_featured)->toBeTrue();

    $this->post(route('admin.consultations.toggle-featured', $consultation))->assertRedirect();
    expect($consultation->fresh()->is_featured)->toBeFalse();
});

test('force deleting a consultation removes its stored images', function () {
    Storage::fake('public');
    $image = UploadedFile::fake()->image('a.png')->store('uploads/consultations', 'public');
    $ogImage = UploadedFile::fake()->image('b.png')->store('uploads/consultations', 'public');
    $consultation = Consultation::factory()->create(['image' => $image, 'seo_og_image' => $ogImage]);

    $consultation->forceDelete();

    Storage::disk('public')->assertMissing([$image, $ogImage]);
});

test('consultations no longer have a duration', function () {
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.store'), ['name' => 'No Duration', 'status' => 'draft', 'duration_minutes' => 60])
        ->assertSessionHasNoErrors();

    expect(Schema::hasColumn('consultations', 'duration_minutes'))->toBeFalse()
        ->and(Consultation::sole()->getAttributes())->not->toHaveKey('duration_minutes')
        ->and((new Consultation)->getFillable())->not->toContain('duration_minutes');
});

test('consultations no longer have a category', function () {
    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.store'), ['name' => 'No Category', 'status' => 'draft', 'category_id' => 1])
        ->assertSessionHasNoErrors();

    $consultation = Consultation::sole();

    expect(Schema::hasColumn('consultations', 'category_id'))->toBeFalse()
        ->and($consultation->getAttributes())->not->toHaveKey('category_id')
        ->and(method_exists($consultation, 'category'))->toBeFalse();

    $this->get(route('admin.consultations.show', $consultation))
        ->assertInertia(fn ($page) => $page
            ->missing('consultation.category_id')
            ->missing('consultation.category')
        );
});

test('consultations no longer have a price', function () {
    expect(Schema::hasColumn('consultations', 'price'))->toBeFalse();

    $this->actingAs(consultationManager());

    $this->post(route('admin.consultations.store'), ['name' => 'Priced Attempt', 'status' => 'draft', 'price' => '999'])
        ->assertSessionHasNoErrors();

    expect(Consultation::sole()->getAttributes())->not->toHaveKey('price');
});
