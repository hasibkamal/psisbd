<?php

namespace App\Modules\Product\DTOs;

readonly class ProductCategoryDTO
{
    public function __construct(
        public ?int $id,
        public string $name,
        public ?string $slug,
        public ?string $image,
        public ?string $description,
        public bool $is_featured = false,
        public ?int $sort_order = 0,
        public ?string $status = null,
        public ?string $seo_meta_title = null,
        public ?string $seo_meta_keywords = null,
        public ?string $seo_meta_description = null,
        public ?string $seo_og_title = null,
        public ?string $seo_og_description = null,
        public ?string $seo_og_image = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: $data['id'] ?? null,
            name: $data['name'],
            slug: $data['slug'] ?? null,
            image: $data['image'] ?? null,
            description: $data['description'] ?? null,
            is_featured: (bool) ($data['is_featured'] ?? false),
            sort_order: isset($data['sort_order']) ? (int) $data['sort_order'] : 0,
            status: $data['status'] ?? null,
            seo_meta_title: $data['seo_meta_title'] ?? null,
            seo_meta_keywords: $data['seo_meta_keywords'] ?? null,
            seo_meta_description: $data['seo_meta_description'] ?? null,
            seo_og_title: $data['seo_og_title'] ?? null,
            seo_og_description: $data['seo_og_description'] ?? null,
            seo_og_image: $data['seo_og_image'] ?? null,
        );
    }

    public function toArray(): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'image' => $this->image,
            'description' => $this->description,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'status' => $this->status,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
            'seo_og_image' => $this->seo_og_image,
        ];
    }
}
