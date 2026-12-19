<?php

namespace App\Modules\Product\Repositories;

use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Service;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;

class ServiceRepository
{
    /**
     * Columns the admin list may be sorted by.
     */
    public const SORTABLE_COLUMNS = ['id', 'name', 'sort_order', 'status', 'created_at'];

    /**
     * Get paginated, non-archived services with filters.
     */
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'id',
        string $sortDirection = 'desc',
        ?string $search = null,
        ?string $status = null,
        ?bool $isFeatured = null,
    ): Paginator {
        $sortBy = in_array($sortBy, self::SORTABLE_COLUMNS, true) ? $sortBy : 'id';
        $sortDirection = strtolower($sortDirection) === 'asc' ? 'asc' : 'desc';

        return $this->applyFilters($search, $status, $isFeatured)
            // Rows without a value go after the filled ones in either direction.
            ->when($sortBy === 'sort_order', fn (Builder $q) => $q->orderByRaw('sort_order IS NULL'))
            ->orderBy($sortBy, $sortDirection)
            ->paginate($perPage);
    }

    /**
     * @return array<string, int> Service count keyed by every {@see ServiceStatus} value.
     */
    public function stats(?string $search = null, ?bool $isFeatured = null): array
    {
        $counts = $this->applyFilters($search, null, $isFeatured)
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return collect(ServiceStatus::cases())
            ->mapWithKeys(fn (ServiceStatus $status) => [
                $status->value => (int) ($counts[$status->value] ?? 0),
            ])
            ->all();
    }

    /**
     * Create a new service.
     *
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Service
    {
        return Service::create($data);
    }

    /**
     * Update a service.
     *
     * @param  array<string, mixed>  $data
     */
    public function update(Service $service, array $data): bool
    {
        return $service->update($data);
    }

    /**
     * Soft delete a service.
     */
    public function delete(Service $service): bool
    {
        return (bool) $service->delete();
    }

    /**
     * Permanently delete a service.
     */
    public function forceDelete(Service $service): bool
    {
        return (bool) $service->forceDelete();
    }

    /**
     * Restore a soft-deleted service.
     */
    public function restore(Service $service): bool
    {
        return $service->restore();
    }

    /**
     * Flip the featured flag.
     */
    public function toggleFeatured(Service $service): bool
    {
        return $service->update(['is_featured' => ! $service->is_featured]);
    }

    private function applyFilters(?string $search, ?string $status, ?bool $isFeatured): Builder
    {
        return Service::query()
            ->withoutArchived()
            ->when($search, fn (Builder $q) => $q->search($search))
            ->when($status, fn (Builder $q) => $q->status($status))
            ->when($isFeatured !== null, fn (Builder $q) => $q->where('is_featured', $isFeatured));
    }
}
