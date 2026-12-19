<?php

namespace App\Modules\Product\Repositories;

use App\Modules\Product\Models\ProductCategory;
use Illuminate\Contracts\Pagination\Paginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;

class ProductCategoryRepository
{
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'id',
        string $sortDirection = 'desc',
        ?string $search = null,
        ?bool $active = null,
        ?bool $featured = null,
    ): Paginator {
        $query = $this->applyFilters($search, $active, $featured);

        return $query
            ->orderBy($sortBy, $sortDirection)
            ->paginate($perPage);
    }

    public function all(bool $activeOnly = true): Collection
    {
        $query = ProductCategory::query()->withoutArchived();
        if ($activeOnly) {
            $query->active();
        }

        return $query->sorted()->get();
    }

    public function find(int $id): ?ProductCategory
    {
        return ProductCategory::find($id);
    }

    public function findBySlug(string $slug): ?ProductCategory
    {
        return ProductCategory::where('slug', $slug)->first();
    }

    public function create(array $data): ProductCategory
    {
        return ProductCategory::create($data);
    }

    public function update(ProductCategory $category, array $data): bool
    {
        return $category->update($data);
    }

    public function delete(ProductCategory $category): bool
    {
        return (bool) $category->delete();
    }

    private function applyFilters(?string $search = null, ?bool $active = null, ?bool $featured = null): Builder
    {
        $query = ProductCategory::query()->withoutArchived();

        if ($search) {
            $query->where('name', 'like', "%{$search}%");
        }

        if ($active !== null) {
            $query->where('status', $active ? 'active' : 'inactive');
        }

        if ($featured !== null) {
            $query->where('is_featured', $featured);
        }

        return $query;
    }
}
