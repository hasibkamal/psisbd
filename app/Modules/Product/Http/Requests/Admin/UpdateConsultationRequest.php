<?php

namespace App\Modules\Product\Http\Requests\Admin;

use Illuminate\Validation\Rule;

class UpdateConsultationRequest extends StoreConsultationRequest
{
    /**
     * The slug stays unique among consultations, ignoring the one being edited.
     */
    protected function uniqueSlugRule(): mixed
    {
        return Rule::unique('consultations', 'slug')->ignore($this->route('consultation'));
    }
}
