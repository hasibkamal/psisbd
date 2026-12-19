<?php

namespace App\Modules\Dashboard\Repositories;

use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Consultation;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use App\Modules\Product\Models\Service;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class DashboardRepository
{
    // ──────────────────────────────────────────────────────────────────────────
    // Core dashboard
    // ──────────────────────────────────────────────────────────────────────────

    /**
     * Status and featured counts for each catalog type, excluding archived rows.
     *
     * @return array{
     *     products: array<string, int>,
     *     consultations: array<string, int>,
     *     services: array<string, int>,
     *     catalog: array{categories: int},
     * }
     */
    public function getCoreStats(): array
    {
        return [
            'products' => $this->aggregate(Product::query()->withoutArchived(), ProductStatus::cases()),
            'consultations' => $this->aggregate(Consultation::query()->withoutArchived(), ConsultationStatus::cases()),
            'services' => $this->aggregate(Service::query()->withoutArchived(), ServiceStatus::cases()),
            'catalog' => [
                'categories' => ProductCategory::count(),
            ],
        ];
    }

    /**
     * Most recently added, non-archived products.
     *
     * @return array<int, array{id: int, name: string, category: ?string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}>
     */
    public function getCoreRecentProducts(int $limit = 6): array
    {
        return Product::query()
            ->withoutArchived()
            ->with('category')
            ->latest()
            ->latest('id')
            ->limit($limit)
            ->get()
            ->map(fn (Product $product): array => [
                ...$this->recentItem($product),
                'category' => $product->category?->name,
            ])
            ->all();
    }

    /**
     * Most recently added, non-archived consultations.
     *
     * @return array<int, array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}>
     */
    public function getCoreRecentConsultations(int $limit = 5): array
    {
        return $this->recent(Consultation::query()->withoutArchived(), $limit);
    }

    /**
     * Most recently added, non-archived services.
     *
     * @return array<int, array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}>
     */
    public function getCoreRecentServices(int $limit = 5): array
    {
        return $this->recent(Service::query()->withoutArchived(), $limit);
    }

    /**
     * @return array<int, array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}>
     */
    private function recent(Builder $query, int $limit): array
    {
        return $query->latest()
            ->latest('id')
            ->limit($limit)
            ->get()
            ->map(fn (Model $item): array => $this->recentItem($item))
            ->all();
    }

    /**
     * @return array{id: int, name: string, image: ?string, status: ?string, is_featured: bool, created_at: ?string}
     */
    private function recentItem(Model $item): array
    {
        return [
            'id' => $item->id,
            'name' => $item->name,
            'image' => $item->image ? Storage::url($item->image) : null,
            'status' => $item->status?->value,
            'is_featured' => (bool) $item->is_featured,
            'created_at' => $item->created_at?->toISOString(),
        ];
    }

    /**
     * Per-status counts plus the number of featured rows among them.
     *
     * @param  array<int, \BackedEnum>  $statuses
     * @return array<string, int>
     */
    private function aggregate(Builder $query, array $statuses): array
    {
        $values = array_map(fn (\BackedEnum $status) => $status->value, $statuses);

        $counts = (clone $query)->whereIn('status', $values)
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        $byStatus = array_combine($values, array_map(fn (string $value) => (int) ($counts[$value] ?? 0), $values));

        return [
            'total' => array_sum($byStatus),
            ...$byStatus,
            'featured' => (clone $query)->whereIn('status', $values)->where('is_featured', true)->count(),
        ];
    }
}
