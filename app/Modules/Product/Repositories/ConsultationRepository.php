<?php

namespace App\Modules\Product\Repositories;

use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Models\Consultation;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;

class ConsultationRepository
{
    /**
     * Columns the admin list may be sorted by.
     */
    public const SORTABLE_COLUMNS = ['id', 'name', 'sort_order', 'status', 'created_at'];

    /**
     * Get paginated, non-archived consultations with filters.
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
     * @return array<string, int> Consultation count keyed by every {@see ConsultationStatus} value.
     */
    public function stats(?string $search = null, ?bool $isFeatured = null): array
    {
        $counts = $this->applyFilters($search, null, $isFeatured)
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return collect(ConsultationStatus::cases())
            ->mapWithKeys(fn (ConsultationStatus $status) => [
                $status->value => (int) ($counts[$status->value] ?? 0),
            ])
            ->all();
    }

    /**
     * Create a new consultation.
     *
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Consultation
    {
        return Consultation::create($data);
    }

    /**
     * Update a consultation.
     *
     * @param  array<string, mixed>  $data
     */
    public function update(Consultation $consultation, array $data): bool
    {
        return $consultation->update($data);
    }

    /**
     * Soft delete a consultation.
     */
    public function delete(Consultation $consultation): bool
    {
        return (bool) $consultation->delete();
    }

    /**
     * Permanently delete a consultation.
     */
    public function forceDelete(Consultation $consultation): bool
    {
        return (bool) $consultation->forceDelete();
    }

    /**
     * Restore a soft-deleted consultation.
     */
    public function restore(Consultation $consultation): bool
    {
        return $consultation->restore();
    }

    /**
     * Flip the featured flag.
     */
    public function toggleFeatured(Consultation $consultation): bool
    {
        return $consultation->update(['is_featured' => ! $consultation->is_featured]);
    }

    private function applyFilters(?string $search, ?string $status, ?bool $isFeatured): Builder
    {
        return Consultation::query()
            ->withoutArchived()
            ->when($search, fn (Builder $q) => $q->search($search))
            ->when($status, fn (Builder $q) => $q->status($status))
            ->when($isFeatured !== null, fn (Builder $q) => $q->where('is_featured', $isFeatured));
    }
}
