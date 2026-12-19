<?php

namespace App\Modules\CMS\Database\Factories;

use App\Modules\CMS\Models\ErrorLog;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<ErrorLog>
 */
class ErrorLogFactory extends Factory
{
    protected $model = ErrorLog::class;

    public function definition(): array
    {
        return [
            'user_id' => null,
            'message' => fake()->sentence(),
            'context' => null,
            'file' => null,
            'line' => null,
            'trace' => null,
        ];
    }
}
