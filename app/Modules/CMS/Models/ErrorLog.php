<?php

namespace App\Modules\CMS\Models;

use App\Models\User;
use App\Modules\CMS\Database\Factories\ErrorLogFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

#[Fillable([
    'user_id',
    'message',
    'context',
    'file',
    'line',
    'trace',
])]
class ErrorLog extends Model
{
    use HasFactory;

    protected function casts(): array
    {
        return [
            'context' => 'array',
            'line' => 'integer',
        ];
    }

    protected static function newFactory(): ErrorLogFactory
    {
        return ErrorLogFactory::new();
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
