<?php

namespace App\Modules\CMS\Policies;

use App\Models\User;
use App\Modules\CMS\Enums\CmsPermission;

class ErrorLogPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(CmsPermission::ErrorLogView->value);
    }
}
