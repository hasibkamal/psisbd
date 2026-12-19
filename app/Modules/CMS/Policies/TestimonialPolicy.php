<?php

namespace App\Modules\CMS\Policies;

use App\Models\User;
use App\Modules\CMS\Enums\CmsPermission;
use App\Modules\CMS\Models\Testimonial;

class TestimonialPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(CmsPermission::TestimonialView->value);
    }

    public function view(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialView->value);
    }

    public function create(User $user): bool
    {
        return $user->can(CmsPermission::TestimonialCreate->value);
    }

    public function update(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialEdit->value);
    }

    public function delete(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialDelete->value);
    }

    public function restore(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialDelete->value);
    }

    public function forceDelete(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialDelete->value);
    }

    public function toggleActive(User $user, Testimonial $testimonial): bool
    {
        return $user->can(CmsPermission::TestimonialEdit->value);
    }
}
