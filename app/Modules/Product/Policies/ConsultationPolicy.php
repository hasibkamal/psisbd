<?php

namespace App\Modules\Product\Policies;

use App\Models\User;
use App\Modules\Product\Enums\ProductPermission;
use App\Modules\Product\Models\Consultation;

class ConsultationPolicy
{
    /**
     * Determine whether the user can view any consultations.
     */
    public function viewAny(User $user): bool
    {
        return $user->can(ProductPermission::ConsultationViewAll->value) || $user->can(ProductPermission::ConsultationView->value);
    }

    /**
     * Determine whether the user can view the consultation.
     */
    public function view(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationView->value);
    }

    /**
     * Determine whether the user can create consultations.
     */
    public function create(User $user): bool
    {
        return $user->can(ProductPermission::ConsultationCreate->value);
    }

    /**
     * Determine whether the user can update the consultation.
     */
    public function update(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationEdit->value);
    }

    /**
     * Determine whether the user can delete the consultation.
     */
    public function delete(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationDelete->value);
    }

    /**
     * Determine whether the user can restore the consultation.
     */
    public function restore(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationDelete->value);
    }

    /**
     * Determine whether the user can permanently delete the consultation.
     */
    public function forceDelete(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationDelete->value);
    }

    /**
     * Determine whether the user can publish the consultation.
     */
    public function publish(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationPublish->value);
    }

    /**
     * Determine whether the user can feature/unfeature the consultation.
     */
    public function toggleFeatured(User $user, Consultation $consultation): bool
    {
        return $user->can(ProductPermission::ConsultationEdit->value);
    }
}
