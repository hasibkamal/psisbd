<?php

namespace App\Modules\CMS\Models;

use App\Models\User;
use App\Modules\CMS\Database\Factories\ContactFactory;
use App\Modules\CMS\Enums\ContactStatus;
use App\Modules\CMS\Enums\ContactTopic;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'topic',
    'name',
    'company',
    'email',
    'phone',
    'message',
    'ip_address',
    'user_agent',
    'read_at',
    'status',
    'is_archive',
    'created_by',
    'updated_by',
    'deleted_by',
])]
class Contact extends Model
{
    use HasFactory, SoftDeletes;

    protected static function booted(): void
    {
        bootModel(static::class);
    }

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'topic' => ContactTopic::class,
            'status' => ContactStatus::class,
            'is_archive' => 'boolean',
            'read_at' => 'datetime',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    protected static function newFactory(): ContactFactory
    {
        return ContactFactory::new();
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    /**
     * Match the name, company, email, phone or message.
     */
    public function scopeSearch(Builder $query, string $search): Builder
    {
        return $query->where(function (Builder $q) use ($search) {
            $q->where('name', 'like', "%{$search}%")
                ->orWhere('company', 'like', "%{$search}%")
                ->orWhere('email', 'like', "%{$search}%")
                ->orWhere('phone', 'like', "%{$search}%")
                ->orWhere('message', 'like', "%{$search}%");
        });
    }

    public function scopeWithoutArchived(Builder $query): Builder
    {
        return $query->where('is_archive', 0);
    }

    public function isRead(): bool
    {
        return $this->status === ContactStatus::Read;
    }
}
