<?php

namespace App\Modules\Product\Models;

use App\Models\User;
use App\Modules\Product\Database\Factories\ConsultationFactory;
use App\Modules\Product\Enums\ConsultationStatus;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

#[Fillable([
    'name',
    'slug',
    'description',
    'image',
    'sort_order',
    'is_featured',
    'seo_meta_title',
    'seo_meta_keywords',
    'seo_meta_description',
    'seo_canonical_url',
    'seo_og_title',
    'seo_og_description',
    'seo_og_image',
    'published_at',
    'published_by',
    'status',
    'is_archive',
    'created_by',
    'updated_by',
    'deleted_by',
])]
class Consultation extends Model
{
    use HasFactory, SoftDeletes;

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'is_featured' => 'boolean',
            'is_archive' => 'boolean',
            'status' => ConsultationStatus::class,
            'published_at' => 'datetime',
            'created_at' => 'datetime',
            'updated_at' => 'datetime',
            'deleted_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        bootModel(static::class);
    }

    /**
     * Create a new factory instance for the model.
     */
    protected static function newFactory(): ConsultationFactory
    {
        return ConsultationFactory::new();
    }

    /**
     * Get the user that created the consultation.
     */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    /**
     * Get the user that last updated the consultation.
     */
    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    /**
     * Get the user that published the consultation.
     */
    public function publishedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'published_by');
    }

    /**
     * Scope to filter by status.
     */
    public function scopeStatus(Builder $query, ConsultationStatus|string $status): Builder
    {
        return $query->where('status', $status instanceof ConsultationStatus ? $status->value : $status);
    }

    /**
     * Scope to filter featured consultations.
     */
    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /**
     * Scope to search by name.
     */
    public function scopeSearch(Builder $query, string $search): Builder
    {
        return $query->where('name', 'like', "%{$search}%");
    }

    public function scopeWithoutArchived(Builder $query): Builder
    {
        return $query->where('is_archive', 0);
    }
}
