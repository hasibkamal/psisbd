<?php

namespace App\Modules\Product\Repositories;

use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

class ProductRepository
{
    /**
     * Columns the product lists may be sorted by; anything else falls back to `id`.
     */
    public const SORTABLE_COLUMNS = ['id', 'name', 'sort_order', 'status', 'created_at'];

    /**
     * Get paginated products with filters.
     */
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'id',
        string $sortDirection = 'desc',
        ?string $search = null,
        ?string $status = null,
        ?int $categoryId = null,
        ?bool $isFeatured = null,
    ): Paginator {
        $sortBy = in_array($sortBy, self::SORTABLE_COLUMNS, true) ? $sortBy : 'id';
        $sortDirection = strtolower($sortDirection) === 'asc' ? 'asc' : 'desc';
        $query = $this->applyFilters($search, $status, $categoryId, $isFeatured);

        return $query
            ->with('category')
            // Products without a sort order go after the ordered ones in either direction.
            ->when($sortBy === 'sort_order', fn (Builder $q) => $q->orderByRaw('sort_order IS NULL'))
            ->orderBy($sortBy, $sortDirection)
            ->paginate($perPage);
    }

    /**
     * @return array<string, int> Product count keyed by every {@see ProductStatus} value.
     */
    public function stats(
        ?string $search = null,
        ?int $categoryId = null,
        ?bool $isFeatured = null,
    ): array {
        $counts = $this->applyFilters(
            search: $search,
            status: null,
            categoryId: $categoryId,
            isFeatured: $isFeatured,
        )
            ->selectRaw('status, COUNT(*) as count')
            ->groupBy('status')
            ->pluck('count', 'status');

        return collect(ProductStatus::cases())
            ->mapWithKeys(fn (ProductStatus $status) => [
                $status->value => (int) ($counts[$status->value] ?? 0),
            ])
            ->all();
    }

    /**
     * Get all published products with pagination.
     */
    public function getPublished(int $perPage = 12): Paginator
    {
        return Product::status(ProductStatus::Published)
            ->orderBy('featured', 'desc')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get featured products.
     */
    public function getFeatured(int $limit = 8): Collection
    {
        return Product::status(ProductStatus::Published)
            ->featured()
            ->orderBy('created_at', 'desc')
            ->limit($limit)
            ->get();
    }

    /**
     * Find product by ID.
     */
    public function find(int $id): ?Product
    {
        return Product::find($id);
    }

    /**
     * Get all non-archived products. Used to populate simple product pickers.
     */
    public function all(): Collection
    {
        return Product::query()
            ->withoutArchived()
            ->orderBy('name')
            ->get(['id', 'name']);
    }

    /**
     * Find product by slug.
     */
    public function findBySlug(string $slug): ?Product
    {
        return Product::where('slug', $slug)->first();
    }

    /**
     * Create a new product.
     */
    public function create(array $data): Product
    {
        return Product::create($data);
    }

    /**
     * Update a product.
     */
    public function update(Product $product, array $data): bool
    {
        return $product->update($data);
    }

    /**
     * Delete a product.
     */
    public function delete(Product $product): bool
    {
        return (bool) $product->delete();
    }

    /**
     * Force delete a product.
     */
    public function forceDelete(Product $product): bool
    {
        return $product->forceDelete();
    }

    /**
     * Restore a soft-deleted product.
     */
    public function restore(Product $product): bool
    {
        return $product->restore();
    }

    /**
     * Toggle product status.
     */
    public function toggleStatus(Product $product): bool
    {
        $newStatus = $product->status === ProductStatus::Published
            ? ProductStatus::Draft
            : ProductStatus::Published;

        return $product->update(['status' => $newStatus]);
    }

    /**
     * Toggle featured status.
     */
    public function toggleFeatured(Product $product): bool
    {
        return $product->update(['featured' => ! $product->featured]);
    }

    /**
     * Get related products (same category or featured).
     */
    public function getRelated(Product $product, int $limit = 6): Collection
    {
        return Product::status(ProductStatus::Published)
            ->where('id', '!=', $product->id)
            ->where(function (Builder $query) use ($product) {
                $query->where('category_id', $product->category_id)
                    ->orWhere('is_featured', true);
            })
            ->with('category')
            ->orderBy('is_featured', 'desc')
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
        ?bool $isFeatured = null,
    ): Builder {
        $query = Product::query()->withoutArchived();

        if ($search) {
            $query->search($search);
        }

        if ($status) {
            $query->status($status);
        }

        if ($categoryId) {
            $query->byCategory($categoryId);
        }

        if ($isFeatured !== null) {
            $query->where('is_featured', $isFeatured);
        }

        return $query;
    }
}
