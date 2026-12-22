<?php

namespace App\Modules\Product\Observers;

use App\Modules\Product\Models\Service;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Storage;

class ServiceObserver
{
    /**
     * Generate the slug from the name when creating.
     */
    public function creating(Service $service): void
    {
        $service->slug = generateSlug($service->name, $service);
    }

    /**
     * Regenerate the slug when the name changes.
     */
    public function updating(Service $service): void
    {
        if ($service->isDirty('name')) {
            $service->slug = generateSlug($service->name, $service);
        } elseif (blank($service->slug)) {
            $service->slug = $service->getOriginal('slug');
        }
    }

    /**
     * The shared `configuration()` payload lists services in the footer; refresh it
     * after any create, update, publish or restore.
     */
    public function saved(Service $service): void
    {
        Cache::forget('configuration');
    }

    /**
     * Refresh the shared `configuration()` payload after a soft or permanent delete.
     */
    public function deleted(Service $service): void
    {
        Cache::forget('configuration');
    }

    /**
     * Remove the stored image and OG image once the service is permanently deleted.
     */
    public function forceDeleted(Service $service): void
    {
        foreach ([$service->image, $service->seo_og_image] as $path) {
            if ($path) {
                Storage::disk('public')->delete($path);
            }
        }
    }
}
