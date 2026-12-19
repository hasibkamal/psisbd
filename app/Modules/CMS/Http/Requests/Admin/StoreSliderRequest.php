<?php

// app/Modules/CMS/Http/Requests/Admin/StoreSliderRequest.php

namespace App\Modules\CMS\Http\Requests\Admin;

use App\Modules\CMS\Enums\SliderStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreSliderRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'description' => ['nullable', 'string'],
            'image' => ['required', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:5120'],
            'is_active' => ['nullable', 'boolean'],
            'sort_order' => ['nullable', 'integer', 'min:0'],
            'seo_meta_title' => ['nullable', 'string', 'max:255'],
            'seo_meta_keywords' => ['nullable', 'string'],
            'seo_meta_description' => ['nullable', 'string'],
            'seo_canonical_url' => ['nullable', 'url', 'max:500'],
            'seo_og_title' => ['nullable', 'string', 'max:255'],
            'seo_og_description' => ['nullable', 'string'],
            'seo_og_image' => ['nullable', 'string', 'max:500'],
            'status' => ['nullable', Rule::enum(SliderStatus::class)],
            'is_archive' => ['nullable', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Slider title is required.',
            'image.required' => 'Slider image is required.',
            'image.max' => 'Image size must not exceed 5MB.',
        ];
    }
}
