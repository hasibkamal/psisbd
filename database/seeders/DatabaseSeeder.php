<?php

namespace Database\Seeders;

use App\Modules\Auth\Database\Seeders\RolesAndPermissionsSeeder;
use App\Modules\Product\Database\Seeders\ConsultationSeeder;
use App\Modules\Product\Database\Seeders\ProductSeeder;
use App\Modules\Product\Database\Seeders\ServiceSeeder;
use App\Modules\User\Database\Seeders\UserSeeder;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            RolesAndPermissionsSeeder::class,
            UserSeeder::class,
            ProductSeeder::class,
            ServiceSeeder::class,
            ConsultationSeeder::class,
        ]);
    }
}
