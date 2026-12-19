<?php

namespace App\Modules\CMS\Services;

use App\Modules\CMS\Models\ErrorLog;
use Illuminate\Support\Facades\Log;
use Throwable;

/**
 * Stores application errors in the error_logs table.
 */
class ErrorLogService
{
    /**
     * Records the error against the signed-in user, if any. A failure to write
     * the record is sent to the log file so the caller never crashes.
     *
     * @param  array<string, mixed>  $context
     */
    public function log(string $message, array $context = [], ?Throwable $exception = null): ?ErrorLog
    {
        try {
            return ErrorLog::create([
                'user_id' => auth()->id(),
                'message' => $message,
                'context' => $context ?: null,
                'file' => $exception?->getFile(),
                'line' => $exception?->getLine(),
                'trace' => $exception?->getTraceAsString(),
            ]);
        } catch (Throwable $e) {
            Log::error('Error log could not be saved', ['error' => $e->getMessage(), 'message' => $message, 'context' => $context]);

            return null;
        }
    }
}
