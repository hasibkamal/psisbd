<?php

namespace App\Modules\CMS\Database\Factories;

use App\Models\User;
use App\Modules\CMS\Enums\SliderStatus;
use App\Modules\CMS\Models\Slider;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Slider>
 */
class SliderFactory extends Factory
{
    protected $model = Slider::class;

    public function definition(): array
    {
        return [
            'title' => fake()->sentence(4),
            'description' => fake()->boolean(60) ? fake()->paragraph() : null,
            'image' => 'sliders/'.fake()->uuid().'.jpg',
            'is_active' => fake()->boolean(80),
            'sort_order' => fake()->numberBetween(0, 100),
            'seo_meta_title' => fake()->boolean(50) ? fake()->words(5, true) : null,
            'seo_meta_keywords' => fake()->boolean(50) ? implode(', ', fake()->words(5)) : null,
            'seo_meta_description' => fake()->boolean(50) ? fake()->sentence() : null,
            'seo_canonical_url' => null,
            'seo_og_title' => fake()->boolean(40) ? fake()->words(5, true) : null,
            'seo_og_description' => fake()->boolean(40) ? fake()->sentence() : null,
            'seo_og_image' => null,
            'status' => SliderStatus::Active,
            'is_archive' => false,
            'created_by' => User::factory(),
            'updated_by' => User::factory(),
        ];
    }

    public function active(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => true,
            'status' => SliderStatus::Active,
        ]);
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_active' => false,
            'status' => SliderStatus::Inactive,
        ]);
    }
}
