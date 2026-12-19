<?php

namespace App\Modules\CMS\Repositories;

use App\Modules\CMS\Models\Slider;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

class CMSRepository
{
    /**
     * Get paginated CMS entries with filters.
     */
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'id',
        string $sortDirection = 'desc',
        ?string $search = null,
        ?string $status = null,
        ?int $categoryId = null,
    ): Paginator {
        $query = $this->applyFilters($search, $status, $categoryId);

        return $query
            ->orderBy($sortBy, $sortDirection)
            ->paginate($perPage);
    }

    /**
     * Get all published CMS entries with pagination.
     */
    public function getPublished(int $perPage = 12): Paginator
    {
        return Slider::published()
            ->orderBy('featured', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get featured CMS entries.
     */
    public function getFeatured(int $limit = 8): Collection
    {
        return Slider::published()
            ->featured()
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get();
    }

    /**
     * Find CMS entry by ID.
     */
    public function find(int $id): ?Slider
    {
        return Slider::find($id);
    }

    /**
     * Find CMS entry by slug.
     */
    public function findBySlug(string $slug): ?Slider
    {
        return Slider::where('slug', $slug)->first();
    }

    /**
     * Find CMS entry by SKU.
     */
    public function findBySku(string $sku): ?Slider
    {
        return Slider::where('sku', $sku)->first();
    }

    /**
     * Create a new CMS entry.
     */
    public function create(array $data): Slider
    {
        return Slider::create($data);
    }

    /**
     * Update a CMS entry.
     */
    public function update(Slider $cms, array $data): bool
    {
        return $cms->update($data);
    }

    /**
     * Delete a CMS entry.
     */
    public function delete(Slider $cms): bool
    {
        return (bool) $cms->delete();
    }

    /**
     * Force delete a CMS entry.
     */
    public function forceDelete(Slider $cms): bool
    {
        return $cms->forceDelete();
    }

    /**
     * Restore a soft-deleted CMS entry.
     */
    public function restore(Slider $cms): bool
    {
        return $cms->restore();
    }

    /**
     * Toggle CMS entry status.
     */
    public function toggleStatus(Slider $cms): bool
    {
        $newStatus = $cms->status === Slider::STATUS_PUBLISHED
            ? Slider::STATUS_DRAFT
            : Slider::STATUS_PUBLISHED;

        return $cms->update(['status' => $newStatus]);
    }

    /**
     * Toggle featured status.
     */
    public function toggleFeatured(Slider $cms): bool
    {
        return $cms->update(['featured' => ! $cms->featured]);
    }

    /**
     * Check if SKU is unique (excluding current CMS entry).
     */
    public function isSkuUnique(string $sku, ?int $excludeId = null): bool
    {
        $query = Slider::where('sku', $sku);

        if ($excludeId) {
            $query->where('id', '!=', $excludeId);
        }

        return ! $query->exists();
    }

    /**
     * Get related CMS entries (same category or featured).
     */
    public function getRelated(Slider $cms, int $limit = 6): Collection
    {
        return Slider::published()
            ->where('id', '!=', $cms->id)
            ->where(function (Builder $query) use ($cms) {
                $query->where('category_id', $cms->category_id)
                    ->orWhere('featured', true);
            })
            ->orderBy('featured', 'desc')
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get();
    }

    /**
     * Apply common filters to query.
     */
    private function applyFilters(
        ?string $search = null,
        ?string $status = null,
        ?int $categoryId = null,
    ): Builder {
        $query = Slider::query()->withoutArchived();

        if ($search) {
            $query->search($search);
        }

        if ($status) {
            $query->status($status);
        }

        if ($categoryId) {
            $query->byCategory($categoryId);
        }

        return $query;
    }
}
