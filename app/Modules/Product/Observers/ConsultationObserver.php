<?php

namespace App\Modules\Product\Observers;

use App\Modules\Product\Models\Consultation;
use Illuminate\Support\Facades\Storage;

class ConsultationObserver
{
    /**
     * Generate the slug from the name when creating.
     */
    public function creating(Consultation $consultation): void
    {
        $consultation->slug = generateSlug($consultation->name, $consultation);
    }

    /**
     * Regenerate the slug when the name changes.
     */
    public function updating(Consultation $consultation): void
    {
        if ($consultation->isDirty('name')) {
            $consultation->slug = generateSlug($consultation->name, $consultation);
        } elseif (blank($consultation->slug)) {
            $consultation->slug = $consultation->getOriginal('slug');
        }
    }

    /**
     * Remove the stored image and OG image once the consultation is permanently deleted.
     */
    public function forceDeleted(Consultation $consultation): void
    {
        foreach ([$consultation->image, $consultation->seo_og_image] as $path) {
            if ($path) {
                Storage::disk('public')->delete($path);
            }
        }
    }
}
