<?php

namespace App\Modules\CMS\Database\Seeders;

use App\Models\User;
use App\Modules\CMS\Models\Slider;
use Illuminate\Database\Seeder;

class SliderSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::first() ?? User::factory()->create();

        // Active sliders
        Slider::factory(5)
            ->active()
            ->state(['created_by' => $user->id, 'updated_by' => $user->id])
            ->create();

        // Inactive sliders
        Slider::factory(2)
            ->inactive()
            ->state(['created_by' => $user->id, 'updated_by' => $user->id])
            ->create();
    }
}
