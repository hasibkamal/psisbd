<?php

namespace App\Modules\CMS\Policies;

use App\Models\User;
use App\Modules\CMS\Enums\CmsPermission;
use App\Modules\CMS\Models\Slider;

class SliderPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(CmsPermission::SliderView->value);
    }

    public function view(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderView->value);
    }

    public function create(User $user): bool
    {
        return $user->can(CmsPermission::SliderCreate->value);
    }

    public function update(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderEdit->value);
    }

    public function delete(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderDelete->value);
    }

    public function restore(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderDelete->value);
    }

    public function forceDelete(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderDelete->value);
    }

    public function toggleActive(User $user, Slider $slider): bool
    {
        return $user->can(CmsPermission::SliderEdit->value);
    }
}
