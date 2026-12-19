<?php

namespace App\Modules\CMS\DTOs;

use App\Modules\CMS\Enums\TestimonialStatus;

readonly class TestimonialDTO
{
    public function __construct(
        public string $name,
        public string $message,
        public ?string $designation = null,
        public ?string $company = null,
        public ?int $rating = null,
        public int $sort_order = 0,
        public string $status = 'active',
        public bool $is_archive = false,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public static function fromArray(array $data): self
    {
        return new self(
            name: $data['name'],
            message: $data['message'],
            designation: $data['designation'] ?? null,
            company: $data['company'] ?? null,
            rating: isset($data['rating']) ? (int) $data['rating'] : null,
            sort_order: (int) ($data['sort_order'] ?? 0),
            status: $data['status'] ?? TestimonialStatus::Active->value,
            is_archive: (bool) ($data['is_archive'] ?? false),
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'name' => $this->name,
            'message' => $this->message,
            'designation' => $this->designation,
            'company' => $this->company,
            'rating' => $this->rating,
            'sort_order' => $this->sort_order,
            'status' => $this->status,
            'is_archive' => $this->is_archive,
        ];
    }
}
