<?php

namespace App\Modules\Product\DTOs;

readonly class ConsultationDTO
{
    public function __construct(
        public ?int $id,
        public string $name,
        public ?string $slug,
        public ?string $description,
        public ?int $sort_order = null,
        public bool $is_featured = false,
        public string $status = 'draft',
        public ?string $seo_meta_title = null,
        public ?string $seo_meta_keywords = null,
        public ?string $seo_meta_description = null,
        public ?string $seo_canonical_url = null,
        public ?string $seo_og_title = null,
        public ?string $seo_og_description = null,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public static function fromArray(array $data): self
    {
        return new self(
            id: $data['id'] ?? null,
            name: $data['name'],
            slug: $data['slug'] ?? null,
            description: $data['description'] ?? null,
            sort_order: isset($data['sort_order']) ? (int) $data['sort_order'] : null,
            is_featured: (bool) ($data['is_featured'] ?? false),
            status: $data['status'] ?? 'draft',
            seo_meta_title: $data['seo_meta_title'] ?? null,
            seo_meta_keywords: $data['seo_meta_keywords'] ?? null,
            seo_meta_description: $data['seo_meta_description'] ?? null,
            seo_canonical_url: $data['seo_canonical_url'] ?? null,
            seo_og_title: $data['seo_og_title'] ?? null,
            seo_og_description: $data['seo_og_description'] ?? null,
        );
    }

    /** @return array<string, mixed> */
    public function toArray(): array
    {
        return [
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'sort_order' => $this->sort_order,
            'is_featured' => $this->is_featured,
            'status' => $this->status,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_canonical_url' => $this->seo_canonical_url,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
        ];
    }
}
