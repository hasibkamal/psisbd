<?php

namespace App\Modules\Product\Http\Requests\Admin;

use Illuminate\Validation\Rule;

class UpdateServiceRequest extends StoreServiceRequest
{
    /**
     * The slug stays unique among services, ignoring the one being edited.
     */
    protected function uniqueSlugRule(): mixed
    {
        return Rule::unique('services', 'slug')->ignore($this->route('service'));
    }
}
