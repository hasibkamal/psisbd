<?php

namespace App\Modules\Product\Http\Requests\Admin;

use App\Modules\Product\Enums\ProductStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends FormRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Normalize empty strings from forceFormData to null
     * so nullable rules work correctly.
     */
    protected function prepareForValidation(): void
    {
        $nullableStrings = [
            'slug', 'specifications',
            'seo_meta_title', 'seo_meta_keywords', 'seo_meta_description', 'seo_canonical_url',
            'seo_og_title', 'seo_og_description',
        ];

        $merge = [];
        foreach ($nullableStrings as $field) {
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
            'category_id' => ['nullable', 'integer', 'exists:product_categories,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', Rule::unique('products')->ignore($this->product)],
            'description' => ['nullable', 'string'],
            'specifications' => ['nullable', 'string'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:1000000'],
            'is_featured' => ['nullable', 'boolean'],
            'status' => ['required', Rule::enum(ProductStatus::class)],
            'seo_meta_title' => ['nullable', 'string', 'max:255'],
            'seo_meta_keywords' => ['nullable', 'string', 'max:500'],
            'seo_meta_description' => ['nullable', 'string', 'max:500'],
            'seo_canonical_url' => ['nullable', 'url', 'max:255'],
            'seo_og_title' => ['nullable', 'string', 'max:255'],
            'seo_og_description' => ['nullable', 'string', 'max:500'],
            'seo_og_image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:2048'],
            'image' => ['nullable', 'image', 'mimes:jpeg,png,jpg,gif,webp', 'max:2048'],
        ];
    }

    /**
     * @return array<string, string|array<string, string>>
     */
    public function messages(): array
    {
        return [
            'required' => 'The :attribute field is required.',
            'string' => 'The :attribute must be text.',
            'numeric' => 'The :attribute must be a number.',
            'integer' => 'The :attribute must be a whole number.',
            'boolean' => 'The :attribute field must be true or false.',
            'array' => 'The :attribute must be a list of items.',
            'url' => 'The :attribute must be a valid URL.',
            'unique' => 'This :attribute has already been taken.',
            'exists' => 'The selected :attribute is invalid.',
            'file' => 'The :attribute must be a valid file.',
            'image' => 'The :attribute must be a valid image.',
            'mimes' => 'The :attribute must be a file of type: :values.',
            'in' => 'The selected :attribute is invalid.',
            'max' => [
                'numeric' => 'The :attribute may not be greater than :max.',
                'string' => 'The :attribute may not be greater than :max characters.',
                'file' => 'The :attribute may not be larger than :max kilobytes.',
            ],
            'min' => [
                'numeric' => 'The :attribute must be at least :min.',
            ],

            'seo_og_image.mimes' => 'Open Graph image must be a JPEG, PNG, JPG, GIF, or WEBP file.',
            'image.mimes' => 'Product image must be a JPEG, PNG, JPG, GIF, or WEBP file.',
            'image.max' => 'Product image must not be larger than 2 MB.',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'category_id' => 'category',
            'name' => 'product name',
            'slug' => 'slug',
            'description' => 'description',
            'specifications' => 'specifications',
            'sort_order' => 'sort order',
            'is_featured' => 'featured status',
            'status' => 'status',
            'seo_meta_title' => 'SEO meta title',
            'seo_meta_keywords' => 'SEO meta keywords',
            'seo_meta_description' => 'SEO meta description',
            'seo_canonical_url' => 'SEO canonical URL',
            'seo_og_title' => 'SEO Open Graph title',
            'seo_og_description' => 'SEO Open Graph description',
            'seo_og_image' => 'SEO Open Graph image',
            'image' => 'product image',
        ];
    }
}
