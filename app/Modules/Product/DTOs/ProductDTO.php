<?php

namespace App\Modules\Product\DTOs;

readonly class ProductDTO
{
    public function __construct(
        public ?int $id,
        public ?int $category_id,
        public string $name,
        public ?string $slug,
        public ?string $description,
        public ?string $specifications,
        public ?int $sort_order = null,
        public bool $is_featured = false,
        public string $status = 'draft',
        public ?string $seo_meta_title = null,
        public ?string $seo_meta_keywords = null,
        public ?string $seo_meta_description = null,
        public ?string $seo_canonical_url = null,
        public ?string $seo_og_title = null,
        public ?string $seo_og_description = null,
        public ?string $seo_og_image = null,
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            id: $data['id'] ?? null,
            category_id: $data['category_id'] ?? null,
            name: $data['name'],
            slug: $data['slug'] ?? null,
            description: $data['description'] ?? null,
            specifications: $data['specifications'] ?? null,
            sort_order: $data['sort_order'] ?? null,
            is_featured: $data['is_featured'] ?? false,
            status: $data['status'] ?? 'draft',
            seo_meta_title: $data['seo_meta_title'] ?? null,
            seo_meta_keywords: $data['seo_meta_keywords'] ?? null,
            seo_meta_description: $data['seo_meta_description'] ?? null,
            seo_canonical_url: $data['seo_canonical_url'] ?? null,
            seo_og_title: $data['seo_og_title'] ?? null,
            seo_og_description: $data['seo_og_description'] ?? null,
            seo_og_image: $data['seo_og_image'] ?? null,
        );
    }

    /** @return array<string, mixed> */
    public function toArray(): array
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
            'status' => $this->status,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_canonical_url' => $this->seo_canonical_url,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
            'seo_og_image' => $this->seo_og_image,
        ];
    }
}
