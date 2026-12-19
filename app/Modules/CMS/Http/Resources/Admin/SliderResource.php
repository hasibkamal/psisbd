<?php

namespace App\Modules\CMS\Http\Resources\Admin;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class SliderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'image' => Storage::url($this->image),
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_canonical_url' => $this->seo_canonical_url,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
            'seo_og_image' => $this->seo_og_image ? Storage::url($this->seo_og_image) : null,
            'status' => $this->status,
            'is_archive' => $this->is_archive,
            'created_by' => $this->created_by,
            'updated_by' => $this->updated_by,
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
