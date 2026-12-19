<?php

namespace App\Modules\Product\Database\Factories;

use App\Models\User;
use App\Modules\Product\Enums\ServiceStatus;
use App\Modules\Product\Models\Service;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Service>
 */
class ServiceFactory extends Factory
{
    protected $model = Service::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->words(3, true).' service';

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1000, 9999),
            'description' => fake()->optional()->paragraph(3),
            'image' => null,
            'sort_order' => fake()->optional()->numberBetween(0, 100),
            'is_featured' => fake()->boolean(20),
            'status' => fake()->randomElement(ServiceStatus::cases()),
            'seo_meta_title' => fake()->optional()->words(5, true),
            'seo_meta_description' => fake()->optional()->sentence(),
            'created_by' => User::factory(),
            'updated_by' => User::factory(),
        ];
    }

    /**
     * State for draft services.
     */
    public function draft(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ServiceStatus::Draft,
        ]);
    }

    /**
     * State for submitted services.
     */
    public function submitted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ServiceStatus::Submitted,
        ]);
    }

    /**
     * State for featured services.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }
}
