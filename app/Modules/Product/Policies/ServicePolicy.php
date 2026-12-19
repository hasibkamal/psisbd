<?php

namespace App\Modules\Product\Policies;

use App\Models\User;
use App\Modules\Product\Enums\ProductPermission;
use App\Modules\Product\Models\Service;

class ServicePolicy
{
    /**
     * Determine whether the user can view any services.
     */
    public function viewAny(User $user): bool
    {
        return $user->can(ProductPermission::ServiceViewAll->value) || $user->can(ProductPermission::ServiceView->value);
    }

    /**
     * Determine whether the user can view the service.
     */
    public function view(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceView->value);
    }

    /**
     * Determine whether the user can create services.
     */
    public function create(User $user): bool
    {
        return $user->can(ProductPermission::ServiceCreate->value);
    }

    /**
     * Determine whether the user can update the service.
     */
    public function update(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceEdit->value);
    }

    /**
     * Determine whether the user can delete the service.
     */
    public function delete(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceDelete->value);
    }

    /**
     * Determine whether the user can restore the service.
     */
    public function restore(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceDelete->value);
    }

    /**
     * Determine whether the user can permanently delete the service.
     */
    public function forceDelete(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceDelete->value);
    }

    /**
     * Determine whether the user can publish the service.
     */
    public function publish(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServicePublish->value);
    }

    /**
     * Determine whether the user can feature/unfeature the service.
     */
    public function toggleFeatured(User $user, Service $service): bool
    {
        return $user->can(ProductPermission::ServiceEdit->value);
    }
}
