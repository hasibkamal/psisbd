<?php

namespace App\Modules\Product\Database\Factories;

use App\Models\User;
use App\Modules\Product\Enums\ProductStatus;
use App\Modules\Product\Models\Product;
use App\Modules\Product\Models\ProductCategory;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $name = fake()->words(3, true);

        return [
            'category_id' => ProductCategory::query()->inRandomOrder()->value('id'),
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(1000, 9999),
            'description' => fake()->optional()->paragraph(3),
            'specifications' => null,
            'sort_order' => fake()->optional()->numberBetween(0, 100),
            'is_featured' => fake()->boolean(20),
            'status' => fake()->randomElement(ProductStatus::cases()),
            'seo_meta_title' => fake()->optional()->words(5, true),
            'seo_meta_description' => fake()->optional()->sentence(),
            'created_by' => User::factory(),
            'updated_by' => User::factory(),
        ];
    }

    /**
     * State for submitted products.
     */
    public function submitted(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ProductStatus::Submitted,
        ]);
    }

    /**
     * State for draft products.
     */
    public function draft(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ProductStatus::Draft,
        ]);
    }

    /**
     * State for featured products.
     */
    public function featured(): static
    {
        return $this->state(fn (array $attributes) => [
            'is_featured' => true,
        ]);
    }
}
