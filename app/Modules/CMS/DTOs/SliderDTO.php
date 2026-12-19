<?php

namespace App\Modules\CMS\DTOs;

use App\Modules\CMS\Enums\SliderStatus;

readonly class SliderDTO
{
    public function __construct(
        public ?int $id,
        public string $title,
        public ?string $image = null,
        public ?string $description = null,
        public bool $is_active = true,
        public int $sort_order = 0,
        public ?string $seo_meta_title = null,
        public ?string $seo_meta_keywords = null,
        public ?string $seo_meta_description = null,
        public ?string $seo_canonical_url = null,
        public ?string $seo_og_title = null,
        public ?string $seo_og_description = null,
        public ?string $seo_og_image = null,
        public ?string $status = null,
        public bool $is_archive = false,
    ) {}

    public static function fromArray(array $data): self
    {
        $status = $data['status'] ?? SliderStatus::Active->value;

        return new self(
            id: $data['id'] ?? null,
            title: $data['title'],
            image: $data['image'] ?? null,
            description: $data['description'] ?? null,
            // is_active mirrors status rather than reading its own input — status is the
            // only field the admin form exposes now, so it stays the single source of truth.
            is_active: $status === SliderStatus::Active->value,
            sort_order: (int) ($data['sort_order'] ?? 0),
            seo_meta_title: $data['seo_meta_title'] ?? null,
            seo_meta_keywords: $data['seo_meta_keywords'] ?? null,
            seo_meta_description: $data['seo_meta_description'] ?? null,
            seo_canonical_url: $data['seo_canonical_url'] ?? null,
            seo_og_title: $data['seo_og_title'] ?? null,
            seo_og_description: $data['seo_og_description'] ?? null,
            seo_og_image: $data['seo_og_image'] ?? null,
            status: $status,
            is_archive: $data['is_archive'] ?? false,
        );
    }

    public function toArray(): array
    {
        $data = [
            'title' => $this->title,
            'description' => $this->description,
            'is_active' => $this->is_active,
            'sort_order' => $this->sort_order,
            'seo_meta_title' => $this->seo_meta_title,
            'seo_meta_keywords' => $this->seo_meta_keywords,
            'seo_meta_description' => $this->seo_meta_description,
            'seo_canonical_url' => $this->seo_canonical_url,
            'seo_og_title' => $this->seo_og_title,
            'seo_og_description' => $this->seo_og_description,
            'seo_og_image' => $this->seo_og_image,
            'status' => $this->status,
            'is_archive' => $this->is_archive,
        ];

        if ($this->image !== null) {
            $data['image'] = $this->image;
        }

        return $data;
    }
}
