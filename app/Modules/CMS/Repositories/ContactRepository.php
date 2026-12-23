<?php

namespace App\Modules\CMS\Repositories;

use App\Modules\CMS\Models\Contact;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class ContactRepository
{
    /**
     * Columns the admin list may be sorted by.
     */
    public const SORTABLE_COLUMNS = ['name', 'company', 'email', 'topic', 'status', 'created_at'];

    public function paginate(
        int $perPage = 15,
        string $sortBy = 'created_at',
        string $sortDirection = 'desc',
        ?string $search = null,
        ?string $status = null,
        ?string $topic = null,
    ): LengthAwarePaginator {
        $sortBy = in_array($sortBy, self::SORTABLE_COLUMNS, true) ? $sortBy : 'created_at';
        $sortDirection = strtolower($sortDirection) === 'asc' ? 'asc' : 'desc';

        return Contact::query()
            ->withoutArchived()
            ->when($search, fn ($query) => $query->search($search))
            ->when($status, fn ($query) => $query->where('status', $status))
            ->when($topic, fn ($query) => $query->where('topic', $topic))
            ->orderBy($sortBy, $sortDirection)
            ->orderByDesc('id')
            ->paginate($perPage);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function create(array $data): Contact
    {
        return Contact::create($data);
    }

    /**
     * @param  array<string, mixed>  $data
     */
    public function update(Contact $contact, array $data): bool
    {
        return $contact->update($data);
    }

    public function delete(Contact $contact): bool
    {
        return (bool) $contact->delete();
    }
}
