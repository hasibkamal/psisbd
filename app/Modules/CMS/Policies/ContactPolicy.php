<?php

namespace App\Modules\CMS\Policies;

use App\Models\User;
use App\Modules\CMS\Enums\CmsPermission;
use App\Modules\CMS\Models\Contact;

class ContactPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->can(CmsPermission::ContactView->value);
    }

    public function view(User $user, Contact $contact): bool
    {
        return $user->can(CmsPermission::ContactView->value);
    }

    public function update(User $user, Contact $contact): bool
    {
        return $user->can(CmsPermission::ContactEdit->value);
    }

    public function delete(User $user, Contact $contact): bool
    {
        return $user->can(CmsPermission::ContactDelete->value);
    }
}
