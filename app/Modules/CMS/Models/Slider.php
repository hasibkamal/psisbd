<?php

namespace App\Modules\CMS\Models;

use App\Models\User;
use App\Modules\CMS\Database\Factories\SliderFactory;
use App\Modules\CMS\Enums\SliderStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'title',
    'description',
    'image',
    'is_active',
    'sort_order',
    'seo_meta_title',
    'seo_meta_keywords',
    'seo_meta_description',
    'seo_canonical_url',
    'seo_og_title',
    'seo_og_description',
    'seo_og_image',
    'status',
    'is_archive',
    'created_by',
    'updated_by',
])]
class Slider extends Model
{
    use HasFactory, SoftDeletes;

    protected static function booted(): void
    {
        bootModel(static::class);
    }

    protected function casts(): array
    {
        return [
            'is_active' => 'boolean',
            'sort_order' => 'integer',
            'is_archive' => 'boolean',
            'status' => SliderStatus::class,
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    protected static function newFactory(): SliderFactory
    {
        return SliderFactory::new();
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    public function scopeActive(Builder $query): Builder
    {
        return $query->where('status', SliderStatus::Active);
    }

    public function scopeSearch(Builder $query, string $search): Builder
    {
        return $query->where(function (Builder $q) use ($search) {
            $q->where('title', 'like', "%{$search}%")
                ->orWhere('description', 'like', "%{$search}%");
        });
    }

    public function scopeOrdered(Builder $query): Builder
    {
        return $query->orderBy('sort_order')->orderByDesc('created_at');
    }

    public function scopeWithoutArchived(Builder $query): Builder
    {
        return $query->where('is_archive', 0);
    }

    protected function image(): Attribute
    {
        return Attribute::make(
            get: fn (?string $value) => $value
                ? ltrim($value, '/')
                : null,
        );
    }
}
