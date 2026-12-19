<?php

namespace App\Modules\Dashboard\DTOs;

readonly class CoreDashboardDTO
{
    public function __construct(
        /** @var array{total: int, draft: int, submitted: int, published: int, inactive: int, featured: int} */
        public array $products,

        /** @var array{total: int, draft: int, submitted: int, published: int, inactive: int, featured: int} */
        public array $consultations,

        /** @var array{total: int, draft: int, submitted: int, published: int, inactive: int, featured: int} */
        public array $services,

        /** @var array{categories: int} */
        public array $catalog,

        /** @var array<int, array{id: int, name: string, category: ?string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}> */
        public array $recentProducts,

        /** @var array<int, array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}> */
        public array $recentConsultations,

        /** @var array<int, array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}> */
        public array $recentServices,
    ) {}

    /**
     * @return array<string, array<mixed>>
     */
    public function toArray(): array
    {
        return [
            'products' => $this->products,
            'consultations' => $this->consultations,
            'services' => $this->services,
            'catalog' => $this->catalog,
            'recent_products' => $this->recentProducts,
            'recent_consultations' => $this->recentConsultations,
            'recent_services' => $this->recentServices,
        ];
    }
}
