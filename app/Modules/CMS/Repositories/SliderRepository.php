<?php

namespace App\Modules\CMS\Repositories;

use App\Modules\CMS\Models\Slider;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;

class SliderRepository
{
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'sort_order',
        string $sortDirection = 'asc',
        ?string $search = null,
        ?string $status = null,
    ): LengthAwarePaginator {
        return Slider::query()
            ->withoutArchived()
            ->when($search, fn ($query) => $query->search($search))
            ->when($status, fn ($query) => $query->where('status', $status))
            ->orderBy($sortBy, $sortDirection)
            ->orderByDesc('created_at')
            ->paginate($perPage);
    }

    public function find(int $id): ?Slider
    {
        return Slider::find($id);
    }

    public function getActive(): Collection
    {
        return Slider::active()
            ->ordered()
            ->get();
    }

    public function create(array $data): Slider
    {
        return Slider::create($data);
    }

    public function update(Slider $slider, array $data): bool
    {
        return $slider->update($data);
    }

    public function delete(Slider $slider): bool
    {
        return (bool) $slider->delete();
    }

    public function forceDelete(Slider $slider): bool
    {
        return (bool) $slider->forceDelete();
    }

    public function restore(Slider $slider): bool
    {
        return (bool) $slider->restore();
    }
}
