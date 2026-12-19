<?php

use App\Models\User;
use App\Modules\Auth\Enums\RolesEnum;
use App\Modules\Dashboard\Enums\DashboardPermission;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\Service;
use App\Modules\User\Enums\UserStatus;
use App\Modules\User\Enums\UserType;
use Illuminate\Support\Facades\Route;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

function coreDashboardUser(bool $withPermission = true): User
{
    $permission = Permission::firstOrCreate(['name' => DashboardPermission::CoreView->value]);
    $user = User::factory()->core()->create();
    $user->profile->update(['status' => UserStatus::Active]);

    $role = Role::firstOrCreate(['name' => RolesEnum::Admin->value, 'type' => UserType::Core->value]);
    $user->assignRole($role);

    if ($withPermission) {
        $role->givePermissionTo($permission);
    }

    return $user;
}

function dashboardProduct(string $name, ProductStatus $status, bool $isArchived = false): Product
{
    return Product::query()->create([
        'name' => $name,
        'slug' => str($name)->slug()->toString(),
        'status' => $status,
        'is_archive' => $isArchived,
    ]);
}

test('guests are redirected to login', function () {
    $this->get(route('admin.dashboard.core'))->assertRedirect(route('login'));
});

test('core users without permission are forbidden', function () {
    $this->actingAs(coreDashboardUser(withPermission: false))
        ->get(route('admin.dashboard.core'))
        ->assertForbidden();
});

test('it exposes product data, excluding archived products', function () {
    dashboardProduct('Older Published', ProductStatus::Published);
    dashboardProduct('Archived Published', ProductStatus::Published, isArchived: true);
    $latest = dashboardProduct('Latest Draft', ProductStatus::Draft);

    $latest->update(['image' => 'uploads/products/primary.png']);

    $response = $this->actingAs(coreDashboardUser())->get(route('admin.dashboard.core'));

    $response->assertOk()->assertInertia(fn ($page) => $page
        ->component('Dashboard/Admin/core/Index', false)
        ->where('dashboard.products.total', 2)
        ->where('dashboard.products.published', 1)
        ->where('dashboard.products.draft', 1)
        ->where('dashboard.products.inactive', 0)
        ->where('dashboard.catalog', ['categories' => 0])
        ->has('dashboard.recent_products', 2)
        ->where('dashboard.recent_products.0.id', $latest->id)
        ->where('dashboard.recent_products.0.status', 'draft')
        ->missing('dashboard.recent_products.0.price')
        ->missing('dashboard.recent_products.0.sku')
        ->where('dashboard.recent_products.0.image', fn (string $url) => str_ends_with($url, 'products/primary.png'))
    );

    expect(array_keys($response->inertiaProps('dashboard')))->toBe([
        'products',
        'consultations',
        'services',
        'catalog',
        'recent_products',
        'recent_consultations',
        'recent_services',
    ]);
});

test('only the core dashboard route and permission remain', function () {
    $dashboardRoutes = collect(Route::getRoutes()->getRoutes())
        ->map(fn ($route): string => $route->uri())
        ->filter(fn (string $uri): bool => str_contains($uri, 'dashboard'))
        ->values()
        ->all();

    expect($dashboardRoutes)->toBe(['admin/dashboard/core'])
        ->and(DashboardPermission::values())->toBe(['dashboard.core.view']);
});

test('non-core users are sent to their profile after login', function () {
    $user = User::factory()->customer()->create();

    $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'password',
    ])->assertRedirect(route('profile'));
});

test('the dashboard counts only the remaining product statuses', function () {
    dashboardProduct('Submitted Product', ProductStatus::Submitted);
    dashboardProduct('Inactive Product', ProductStatus::Inactive);

    $response = $this->actingAs(coreDashboardUser())->get(route('admin.dashboard.core'));

    $response->assertOk();

    expect($response->inertiaProps('dashboard.products'))->toBe([
        'total' => 2,
        'draft' => 0,
        'submitted' => 1,
        'published' => 0,
        'inactive' => 1,
        'featured' => 0,
    ]);
});

test('it counts consultations and services by status and featured, excluding archived rows', function () {
    Consultation::factory()->create(['status' => 'published', 'is_featured' => true, 'is_archive' => false]);
    Consultation::factory()->create(['status' => 'draft', 'is_featured' => false, 'is_archive' => false]);
    Consultation::factory()->create(['status' => 'published', 'is_featured' => true, 'is_archive' => true]);
    Service::factory()->create(['status' => 'submitted', 'is_featured' => false, 'is_archive' => false]);
    Service::factory()->create(['status' => 'inactive', 'is_featured' => true, 'is_archive' => false]);

    $response = $this->actingAs(coreDashboardUser())->get(route('admin.dashboard.core'));

    $response->assertOk();

    expect($response->inertiaProps('dashboard.consultations'))->toBe([
        'total' => 2,
        'draft' => 1,
        'submitted' => 0,
        'published' => 1,
        'inactive' => 0,
        'featured' => 1,
    ])->and($response->inertiaProps('dashboard.services'))->toBe([
        'total' => 2,
        'draft' => 0,
        'submitted' => 1,
        'published' => 0,
        'inactive' => 1,
        'featured' => 1,
    ]);
});

test('it lists the latest five consultations and services, newest first, without archived rows', function () {
    foreach (range(1, 6) as $day) {
        Consultation::factory()->create(['is_archive' => false, 'created_at' => now()->subDays(10 - $day)]);
    }
    Consultation::factory()->create(['is_archive' => true, 'created_at' => now()]);
    $service = Service::factory()->create([
        'is_archive' => false,
        'is_featured' => true,
        'status' => 'published',
        'image' => 'uploads/services/photo.png',
    ]);

    $response = $this->actingAs(coreDashboardUser())->get(route('admin.dashboard.core'));

    $latestConsultation = Consultation::where('is_archive', false)->latest()->first();

    $response->assertOk()->assertInertia(fn ($page) => $page
        ->has('dashboard.recent_consultations', 5)
        ->where('dashboard.recent_consultations.0.id', $latestConsultation->id)
        ->has('dashboard.recent_services', 1)
        ->where('dashboard.recent_services.0.id', $service->id)
        ->where('dashboard.recent_services.0.status', 'published')
        ->where('dashboard.recent_services.0.is_featured', true)
        ->where('dashboard.recent_services.0.image', fn (string $url) => str_ends_with($url, 'services/photo.png'))
        ->missing('dashboard.recent_services.0.price')
    );
});
