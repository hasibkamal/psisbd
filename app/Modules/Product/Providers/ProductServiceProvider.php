<?php

namespace App\Modules\Product\Providers;

use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Models\Service;
use App\Modules\Product\Observers\ConsultationObserver;
use App\Modules\Product\Observers\ProductCategoryObserver;
use App\Modules\Product\Observers\ProductObserver;
use App\Modules\Product\Observers\ServiceObserver;
use App\Modules\Product\Policies\ConsultationPolicy;
use App\Modules\Product\Policies\ProductCategoryPolicy;
use App\Modules\Product\Policies\ProductPolicy;
use App\Modules\Product\Policies\ServicePolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class ProductServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        // Load module migrations
        $this->loadMigrationsFrom(__DIR__.'/../Database/migrations');

        // Load module routes
        $this->loadRoutesFrom(__DIR__.'/../Routes/web.php');
        $this->loadRoutesFrom(__DIR__.'/../Routes/admin.php');
        $this->loadRoutesFrom(__DIR__.'/../Routes/api.php');

        Gate::policy(Product::class, ProductPolicy::class);
        Gate::policy(ProductCategory::class, ProductCategoryPolicy::class);
        Gate::policy(Consultation::class, ConsultationPolicy::class);
        Gate::policy(Service::class, ServicePolicy::class);

        Product::observe(ProductObserver::class);
        ProductCategory::observe(ProductCategoryObserver::class);
        Consultation::observe(ConsultationObserver::class);
        Service::observe(ServiceObserver::class);
    }
}
