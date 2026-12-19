<?php

use App\Models\User;
use App\Modules\Auth\Enums\PermissionEnum;
use App\Modules\CMS\Enums\CmsPermission;
use App\Modules\CMS\Enums\TestimonialStatus;
use App\Modules\CMS\Models\Testimonial;
use App\Modules\CMS\Services\TestimonialService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(testimonialPermissions())->each(fn (string $name) => Permission::firstOrCreate(['name' => $name]));
});

/**
 * @return list<string>
 */
function testimonialPermissions(): array
{
    return [
        CmsPermission::TestimonialView->value,
        CmsPermission::TestimonialCreate->value,
        CmsPermission::TestimonialEdit->value,
        CmsPermission::TestimonialDelete->value,
    ];
}

function testimonialManager(): User
{
    $user = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Testimonial Manager Test Role']);
    $role->givePermissionTo(testimonialPermissions());
    $user->assignRole($role);

    return $user;
}

/**
 * @return array<string, mixed>
 */
function validTestimonialPayload(array $overrides = []): array
{
    return array_merge([
        'name' => 'Rahim Uddin',
        'designation' => 'Managing Director',
        'company' => 'Acme Ltd',
        'message' => 'Excellent service and quick delivery.',
        'rating' => 5,
        'sort_order' => 3,
        'status' => 'active',
    ], $overrides);
}

test('the testimonials table has the expected columns', function () {
    expect(Schema::hasColumns('testimonials', [
        'id', 'name', 'designation', 'company', 'photo', 'message', 'rating', 'sort_order',
        'status', 'is_archive', 'created_by', 'updated_by', 'deleted_by', 'created_at', 'updated_at', 'deleted_at',
    ]))->toBeTrue();
});

test('testimonial permissions are registered with the application permission list', function () {
    expect(PermissionEnum::all())->toContain(...testimonialPermissions());
});

test('guests are redirected away from the testimonials index', function () {
    $this->get(route('admin.cms.testimonials.index'))->assertRedirect();
});

test('users without permission cannot view testimonials', function () {
    $this->actingAs(User::factory()->create())
        ->get(route('admin.cms.testimonials.index'))
        ->assertForbidden();
});

test('managers can list testimonials, excluding archived ones', function () {
    Testimonial::factory()->count(2)->create();
    Testimonial::factory()->create(['is_archive' => true]);

    $this->actingAs(testimonialManager())
        ->get(route('admin.cms.testimonials.index'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('CMS/Admin/testimonials/Index', false)
            ->has('testimonials.data', 2)
            ->where('filters.sort_by', 'sort_order'));
});

test('the index can be searched by name, company or message', function () {
    Testimonial::factory()->create(['name' => 'Karim', 'company' => 'Zeta', 'message' => 'Fine']);
    Testimonial::factory()->create(['name' => 'Other', 'company' => 'Acme Corp', 'message' => 'Fine']);
    Testimonial::factory()->create(['name' => 'Third', 'company' => null, 'message' => 'Truly Acme quality']);

    $this->actingAs(testimonialManager())
        ->get(route('admin.cms.testimonials.index', ['search' => 'Acme']))
        ->assertInertia(fn ($page) => $page->has('testimonials.data', 2));
});

test('the index ignores unknown sort columns', function () {
    Testimonial::factory()->count(2)->create();

    $this->actingAs(testimonialManager())
        ->get(route('admin.cms.testimonials.index', ['sort_by' => 'password', 'sort_direction' => 'sideways']))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->has('testimonials.data', 2));
});

test('the index can be sorted by rating', function () {
    Testimonial::factory()->create(['name' => 'Low', 'rating' => 2]);
    Testimonial::factory()->create(['name' => 'High', 'rating' => 5]);

    $this->actingAs(testimonialManager())
        ->get(route('admin.cms.testimonials.index', ['sort_by' => 'rating', 'sort_direction' => 'desc']))
        ->assertInertia(fn ($page) => $page->where('testimonials.data.0.name', 'High'));
});

test('the create page renders', function () {
    $this->actingAs(testimonialManager())
        ->get(route('admin.cms.testimonials.create'))
        ->assertOk()
        ->assertInertia(fn ($page) => $page->component('CMS/Admin/testimonials/Create', false));
});

test('a testimonial can be created with a photo', function () {
    Storage::fake('public');
    $user = testimonialManager();

    $this->actingAs($user)
        ->post(route('admin.cms.testimonials.store'), validTestimonialPayload([
            'photo' => UploadedFile::fake()->image('rahim.jpg'),
        ]))
        ->assertRedirect(route('admin.cms.testimonials.index'));

    $testimonial = Testimonial::firstOrFail();

    expect($testimonial->name)->toBe('Rahim Uddin')
        ->and($testimonial->rating)->toBe(5)
        ->and($testimonial->sort_order)->toBe(3)
        ->and($testimonial->status)->toBe(TestimonialStatus::Active)
        ->and($testimonial->created_by)->toBe($user->id)
        ->and($testimonial->photo)->not->toBeNull();

    Storage::disk('public')->assertExists($testimonial->getRawOriginal('photo'));
});

test('a testimonial can be created without optional fields sent as empty strings', function () {
    $this->actingAs(testimonialManager())
        ->post(route('admin.cms.testimonials.store'), validTestimonialPayload([
            'designation' => '',
            'company' => '',
            'rating' => '',
            'sort_order' => '',
        ]))
        ->assertSessionHasNoErrors();

    $testimonial = Testimonial::firstOrFail();

    expect($testimonial->designation)->toBeNull()
        ->and($testimonial->company)->toBeNull()
        ->and($testimonial->rating)->toBeNull()
        ->and($testimonial->sort_order)->toBe(0)
        ->and($testimonial->photo)->toBeNull();
});

test('creating a testimonial validates its input', function (array $overrides, string $field) {
    $this->actingAs(testimonialManager())
        ->post(route('admin.cms.testimonials.store'), validTestimonialPayload($overrides))
        ->assertSessionHasErrors($field);
})->with([
    'missing name' => [['name' => ''], 'name'],
    'missing message' => [['message' => ''], 'message'],
    'rating above five' => [['rating' => 6], 'rating'],
    'rating below one' => [['rating' => 0], 'rating'],
    'negative sort order' => [['sort_order' => -1], 'sort_order'],
    'unknown status' => [['status' => 'published'], 'status'],
    'non-image photo' => [['photo' => UploadedFile::fake()->create('cv.pdf', 10, 'application/pdf')], 'photo'],
]);

test('users without create permission cannot store testimonials', function () {
    $this->actingAs(User::factory()->create())
        ->post(route('admin.cms.testimonials.store'), validTestimonialPayload())
        ->assertForbidden();

    expect(Testimonial::count())->toBe(0);
});

test('the show and edit pages render the testimonial', function (string $routeName, string $component) {
    $testimonial = Testimonial::factory()->create(['name' => 'Shown Person']);

    $this->actingAs(testimonialManager())
        ->get(route($routeName, $testimonial))
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component($component, false)
            ->where('testimonial.name', 'Shown Person'));
})->with([
    'show' => ['admin.cms.testimonials.show', 'CMS/Admin/testimonials/Show'],
    'edit' => ['admin.cms.testimonials.edit', 'CMS/Admin/testimonials/Edit'],
]);

test('a testimonial can be updated through a spoofed multipart put, keeping its photo', function () {
    $testimonial = Testimonial::factory()->create(['photo' => 'uploads/testimonials/old.jpg']);

    $this->actingAs(testimonialManager())
        ->post(route('admin.cms.testimonials.update', $testimonial), validTestimonialPayload([
            '_method' => 'put',
            'name' => 'Updated Name',
            'rating' => 4,
            'status' => 'inactive',
        ]))
        ->assertRedirect(route('admin.cms.testimonials.index'));

    $testimonial->refresh();

    expect($testimonial->name)->toBe('Updated Name')
        ->and($testimonial->rating)->toBe(4)
        ->and($testimonial->status)->toBe(TestimonialStatus::Inactive)
        ->and($testimonial->getRawOriginal('photo'))->toBe('uploads/testimonials/old.jpg');
});

test('updating with a new photo replaces the old file', function () {
    Storage::fake('public');
    Storage::disk('public')->put('uploads/testimonials/old.jpg', 'old');
    $testimonial = Testimonial::factory()->create(['photo' => 'uploads/testimonials/old.jpg']);

    $this->actingAs(testimonialManager())
        ->put(route('admin.cms.testimonials.update', $testimonial), validTestimonialPayload([
            'photo' => UploadedFile::fake()->image('new.jpg'),
        ]))
        ->assertSessionHasNoErrors();

    $newPhoto = $testimonial->refresh()->getRawOriginal('photo');

    expect($newPhoto)->not->toBe('uploads/testimonials/old.jpg');
    Storage::disk('public')->assertExists($newPhoto);
    Storage::disk('public')->assertMissing('uploads/testimonials/old.jpg');
});

test('a testimonial can be deleted (soft)', function () {
    $testimonial = Testimonial::factory()->create();

    $this->actingAs(testimonialManager())
        ->delete(route('admin.cms.testimonials.destroy', $testimonial))
        ->assertRedirect(route('admin.cms.testimonials.index'));

    $this->assertSoftDeleted($testimonial);
});

test('users without delete permission cannot delete testimonials', function () {
    $testimonial = Testimonial::factory()->create();

    $this->actingAs(User::factory()->create())
        ->delete(route('admin.cms.testimonials.destroy', $testimonial))
        ->assertForbidden();

    $this->assertNotSoftDeleted($testimonial);
});

test('the active status can be toggled', function () {
    $testimonial = Testimonial::factory()->active()->create();

    $this->actingAs(testimonialManager())
        ->post(route('admin.cms.testimonials.toggle-active', $testimonial))
        ->assertRedirect();

    expect($testimonial->refresh()->status)->toBe(TestimonialStatus::Inactive);

    $this->actingAs(testimonialManager())
        ->post(route('admin.cms.testimonials.toggle-active', $testimonial));

    expect($testimonial->refresh()->status)->toBe(TestimonialStatus::Active);
});

test('force deleting a testimonial removes its photo', function () {
    Storage::fake('public');
    Storage::disk('public')->put('uploads/testimonials/gone.jpg', 'x');
    $testimonial = Testimonial::factory()->create(['photo' => 'uploads/testimonials/gone.jpg']);

    app(TestimonialService::class)->forceDelete($testimonial);

    expect(Testimonial::withTrashed()->count())->toBe(0);
    Storage::disk('public')->assertMissing('uploads/testimonials/gone.jpg');
});
