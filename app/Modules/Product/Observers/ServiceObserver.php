<?php

namespace App\Modules\Product\Observers;

use App\Modules\Product\Models\Service;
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
