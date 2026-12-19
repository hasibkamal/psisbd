<?php

namespace App\Modules\CMS\Repositories;

use App\Modules\CMS\Models\Testimonial;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class TestimonialRepository
{
    /**
     * Columns the admin list may be sorted by.
     */
    public const SORTABLE_COLUMNS = ['name', 'company', 'rating', 'sort_order', 'status', 'created_at'];

    public function paginate(
        int $perPage = 15,
        string $sortBy = 'sort_order',
        string $sortDirection = 'asc',
        ?string $search = null,
        ?string $status = null,
    ): LengthAwarePaginator {
        $sortBy = in_array($sortBy, self::SORTABLE_COLUMNS, true) ? $sortBy : 'sort_order';
        $sortDirection = strtolower($sortDirection) === 'desc' ? 'desc' : 'asc';

        return Testimonial::query()
            ->withoutArchived()
            ->when($search, fn ($query) => $query->search($search))
            ->when($status, fn ($query) => $query->where('status', $status))
            ->orderBy($sortBy, $sortDirection)
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    /**
     * Active, non-archived testimonials in display order, for the storefront.
     */
    public function getActive(): Collection
    {
        return Testimonial::active()->withoutArchived()->ordered()->get();
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Testimonial
    {
        return Testimonial::create($data);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Testimonial $testimonial, array $data): bool
    {
        return $testimonial->update($data);
    }

    public function delete(Testimonial $testimonial): bool
    {
        return (bool) $testimonial->delete();
    }

    public function forceDelete(Testimonial $testimonial): bool
    {
        return (bool) $testimonial->forceDelete();
    }

    public function restore(Testimonial $testimonial): bool
    {
        return (bool) $testimonial->restore();
    }
}
