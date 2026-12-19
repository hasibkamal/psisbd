<?php

use App\Models\User;
use App\Modules\CMS\Models\Slider;
use App\Modules\CMS\Services\SliderService;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->withoutVite();

    collect(['cms.slider.view', 'cms.slider.create', 'cms.slider.edit', 'cms.slider.delete'])
        ->each(fn ($name) => Permission::firstOrCreate(['name' => $name]));
});

function createUserWithSliderPermissions(): User
{
    $user = User::factory()->create();

    $role = Role::firstOrCreate(['name' => 'Slider Manager Test Role']);
    $role->givePermissionTo(['cms.slider.view', 'cms.slider.create', 'cms.slider.edit', 'cms.slider.delete']);
    $user->assignRole($role);

    return $user;
}

test('guests are redirected to login', function () {
    $this->get(route('admin.cms.sliders.index'))->assertRedirect(route('login'));
});

test('users without permission cannot access sliders', function () {
    $this->actingAs(User::factory()->create());
    $this->get(route('admin.cms.sliders.index'))->assertForbidden();
});

test('authorised users can view slider index', function () {
    $this->actingAs(createUserWithSliderPermissions());
    $this->get(route('admin.cms.sliders.index'))->assertOk();
});

test('authorised users can view create form', function () {
    $this->actingAs(createUserWithSliderPermissions());
    $this->get(route('admin.cms.sliders.create'))->assertOk();
});

test('authorised users can store a slider', function () {
    Storage::fake('public');
    $this->actingAs(createUserWithSliderPermissions());

    $this->post(route('admin.cms.sliders.store'), [
        'title' => 'Test Slider',
        'image' => UploadedFile::fake()->image('test.jpg'),
        'is_active' => true,
        'sort_order' => 1,
        'status' => 'active',
    ])->assertRedirect(route('admin.cms.sliders.index'));

    $this->assertDatabaseHas('sliders', ['title' => 'Test Slider']);
});

test('store fails validation when title is missing', function () {
    $this->actingAs(createUserWithSliderPermissions());

    $this->post(route('admin.cms.sliders.store'), ['image' => 'test.jpg'])
        ->assertSessionHasErrors('title');
});

test('authorised users can view a slider', function () {
    $slider = Slider::factory()->create();
    $this->actingAs(createUserWithSliderPermissions());

    $this->get(route('admin.cms.sliders.show', $slider))->assertOk();
});

test('authorised users can view edit form', function () {
    $slider = Slider::factory()->create();
    $this->actingAs(createUserWithSliderPermissions());

    $this->get(route('admin.cms.sliders.edit', $slider))->assertOk();
});

test('authorised users can update a slider', function () {
    $slider = Slider::factory()->create(['title' => 'Old Title']);
    $this->actingAs(createUserWithSliderPermissions());

    $this->put(route('admin.cms.sliders.update', $slider), [
        'title' => 'New Title',
    ])->assertRedirect(route('admin.cms.sliders.index'));

    $this->assertDatabaseHas('sliders', ['id' => $slider->id, 'title' => 'New Title']);
});

test('authorised users can soft-delete a slider', function () {
    $slider = Slider::factory()->create();
    $this->actingAs(createUserWithSliderPermissions());

    $this->delete(route('admin.cms.sliders.destroy', $slider))
        ->assertRedirect(route('admin.cms.sliders.index'));

    $this->assertSoftDeleted('sliders', ['id' => $slider->id]);
});

test('toggle active flips the is_active flag', function () {
    $slider = Slider::factory()->create(['is_active' => true]);
    $this->actingAs(createUserWithSliderPermissions());

    $this->post(route('admin.cms.sliders.toggle-active', $slider))->assertRedirect();

    $this->assertDatabaseHas('sliders', ['id' => $slider->id, 'is_active' => false]);
});

test('slider service toggleActive flips the flag', function () {
    $slider = Slider::factory()->create(['is_active' => true]);

    app(SliderService::class)->toggleActive($slider);

    $this->assertDatabaseHas('sliders', ['id' => $slider->id, 'is_active' => false]);
});

test('slider api returns expected fields', function () {
    $slider = Slider::factory()->create(['title' => 'API Test']);
    $user = User::factory()->create();
    $role = Role::firstOrCreate(['name' => 'Slider Viewer Test Role']);
    $role->givePermissionTo('cms.slider.view');
    $user->assignRole($role);

    $this->actingAs($user, 'sanctum')
        ->getJson(route('api.cms.sliders.show', $slider))
        ->assertOk()
        ->assertJsonStructure(['id', 'title', 'image', 'is_active', 'sort_order', 'status', 'is_archive']);
});

test('slider index accepts search filter', function () {
    Slider::factory()->create(['title' => 'Unique AAA']);
    Slider::factory()->create(['title' => 'Other BBB']);
    $this->actingAs(createUserWithSliderPermissions());

    $this->get(route('admin.cms.sliders.index', ['search' => 'AAA']))->assertOk();
});
