<?php

namespace Database\Seeders;

use App\Modules\Auth\Database\Seeders\RolesAndPermissionsSeeder;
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
        ]);
    }
}
