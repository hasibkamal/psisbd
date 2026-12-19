<?php

namespace App\Modules\CMS\Database\Factories;

use App\Models\User;
use App\Modules\CMS\Enums\TestimonialStatus;
use App\Modules\CMS\Models\Testimonial;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Testimonial>
 */
class TestimonialFactory extends Factory
{
    protected $model = Testimonial::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'designation' => fake()->boolean(70) ? fake()->jobTitle() : null,
            'company' => fake()->boolean(70) ? fake()->company() : null,
            'photo' => null,
            'message' => fake()->paragraph(),
            'rating' => fake()->boolean(80) ? fake()->numberBetween(3, 5) : null,
            'sort_order' => fake()->numberBetween(0, 100),
            'status' => TestimonialStatus::Active,
            'is_archive' => false,
            'created_by' => User::factory(),
            'updated_by' => User::factory(),
        ];
    }

    public function active(): static
    {
        return $this->state(fn (array $attributes) => ['status' => TestimonialStatus::Active]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => ['status' => TestimonialStatus::Inactive]);
    }
}
