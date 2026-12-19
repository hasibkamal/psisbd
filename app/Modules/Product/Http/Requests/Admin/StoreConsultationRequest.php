<?php

namespace App\Modules\Product\Http\Requests\Admin;

use App\Modules\Product\Enums\ConsultationStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreConsultationRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Normalize empty strings from forceFormData to null so nullable rules work correctly.
     */
    protected function prepareForValidation(): void
    {
        $nullable = [
            'slug', 'description', 'sort_order',
            'seo_meta_title', 'seo_meta_keywords', 'seo_meta_description', 'seo_canonical_url',
            'seo_og_title', 'seo_og_description',
        ];

        $merge = [];
        foreach ($nullable as $field) {
            if ($this->has($field) && $this->input($field) === '') {
                $merge[$field] = null;
            }
        }

        if (! empty($merge)) {
            $this->merge($merge);
        }
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', $this->uniqueSlugRule()],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:2048'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:1000000'],
            'is_featured' => ['nullable', 'boolean'],
            'status' => ['required', Rule::enum(ConsultationStatus::class)],
            'seo_meta_title' => ['nullable', 'string', 'max:255'],
            'seo_meta_keywords' => ['nullable', 'string', 'max:500'],
            'seo_meta_description' => ['nullable', 'string', 'max:500'],
            'seo_canonical_url' => ['nullable', 'url', 'max:255'],
            'seo_og_title' => ['nullable', 'string', 'max:255'],
            'seo_og_description' => ['nullable', 'string', 'max:500'],
            'seo_og_image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:2048'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'name' => 'consultation name',
            'sort_order' => 'sort order',
            'is_featured' => 'featured status',
            'seo_meta_title' => 'SEO meta title',
            'seo_meta_keywords' => 'SEO meta keywords',
            'seo_meta_description' => 'SEO meta description',
            'seo_canonical_url' => 'SEO canonical URL',
            'seo_og_title' => 'SEO Open Graph title',
            'seo_og_description' => 'SEO Open Graph description',
            'seo_og_image' => 'SEO Open Graph image',
        ];
    }

    protected function uniqueSlugRule(): mixed
    {
        return Rule::unique('consultations', 'slug');
    }
}
