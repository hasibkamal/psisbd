<?php

namespace App\Modules\Product\Database\Factories;

use App\Models\User;
use App\Modules\Product\Enums\ConsultationStatus;
use App\Modules\Product\Models\Consultation;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Consultation>
 */
class ConsultationFactory extends Factory
{
    protected $model = Consultation::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->words(3, true).' consultation';

        return [
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1000, 9999),
            'description' => fake()->optional()->paragraph(3),
            'image' => null,
            'sort_order' => fake()->optional()->numberBetween(0, 100),
            'is_featured' => fake()->boolean(20),
            'status' => fake()->randomElement(ConsultationStatus::cases()),
            'seo_meta_title' => fake()->optional()->words(5, true),
            'seo_meta_description' => fake()->optional()->sentence(),
            'created_by' => User::factory(),
            'updated_by' => User::factory(),
        ];
    }

    /**
     * State for draft consultations.
     */
    public function draft(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ConsultationStatus::Draft,
        ]);
    }

    /**
     * State for submitted consultations.
     */
    public function submitted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ConsultationStatus::Submitted,
        ]);
    }

    /**
     * State for featured consultations.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }
}
