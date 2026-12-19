<?php

namespace App\Modules\CMS\Repositories;

use App\Modules\CMS\Models\ErrorLog;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ErrorLogRepository
{
    public function paginate(
        int $perPage = 15,
        string $sortBy = 'created_at',
        string $sortDirection = 'desc',
        ?string $search = null,
    ): LengthAwarePaginator {
        return ErrorLog::query()
            ->with('user')
            ->when($search, fn ($query) => $query->where('message', 'like', "%{$search}%"))
            ->orderBy($sortBy, $sortDirection)
            ->orderByDesc('id')
            ->paginate($perPage);
    }
}
