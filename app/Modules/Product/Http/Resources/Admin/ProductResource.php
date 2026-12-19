<?php

namespace App\Modules\Product\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'category_id' => $this->category_id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'specifications' => $this->specifications,
            'sort_order' => $this->sort_order,
            'is_featured' => $this->is_featured,
            'is_archive' => $this->is_archive,
            'status' => $this->status,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_canonical_url' => $this->seo_canonical_url,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
            'seo_og_image' => $this->seo_og_image,
            'category' => $this->whenLoaded('category', fn () => (new ProductCategoryResource($this->category))->resolve()),
            'image' => $this->image,
            'image_url' => $this->image ? Storage::url($this->image) : null,
            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
