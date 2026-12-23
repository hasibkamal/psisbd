<?php

namespace App\Modules\CMS\Providers;

use App\Modules\CMS\Models\Configuration;
use App\Modules\CMS\Models\Contact;
use App\Modules\CMS\Models\ErrorLog;
use App\Modules\CMS\Models\Slider;
use App\Modules\CMS\Models\Testimonial;
use App\Modules\CMS\Observers\ConfigurationObserver;
use App\Modules\CMS\Policies\ConfigurationPolicy;
use App\Modules\CMS\Policies\ContactPolicy;
use App\Modules\CMS\Policies\ErrorLogPolicy;
use App\Modules\CMS\Policies\SliderPolicy;
use App\Modules\CMS\Policies\TestimonialPolicy;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class CMSServiceProvider extends ServiceProvider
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

        $this->loadViewsFrom(__DIR__.'/../Resources/views', 'cms');

        // Load module routes
        $this->loadRoutesFrom(__DIR__.'/../Routes/web.php');
        $this->loadRoutesFrom(__DIR__.'/../Routes/admin.php');
        $this->loadRoutesFrom(__DIR__.'/../Routes/api.php');

        Gate::policy(Slider::class, SliderPolicy::class);
        Gate::policy(Testimonial::class, TestimonialPolicy::class);
        Gate::policy(Configuration::class, ConfigurationPolicy::class);
        Gate::policy(Contact::class, ContactPolicy::class);
        Gate::policy(ErrorLog::class, ErrorLogPolicy::class);

        Configuration::observe(ConfigurationObserver::class);
    }
}
