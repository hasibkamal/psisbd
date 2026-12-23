<?php

namespace App\Modules\CMS\Database\Factories;

use App\Modules\CMS\Enums\ContactStatus;
use App\Modules\CMS\Enums\ContactTopic;
use App\Modules\CMS\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Contact>
 */
class ContactFactory extends Factory
{
    protected $model = Contact::class;

    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'topic' => fake()->randomElement(ContactTopic::cases()),
            'name' => fake()->name(),
            'company' => fake()->boolean(70) ? fake()->company() : null,
            'email' => fake()->safeEmail(),
            'phone' => fake()->boolean(70) ? fake()->numerify('+8801#########') : null,
            'message' => fake()->paragraph(),
            'ip_address' => fake()->ipv4(),
            'user_agent' => fake()->userAgent(),
            'read_at' => null,
            'status' => ContactStatus::New,
            'is_archive' => false,
        ];
    }

    public function read(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => ContactStatus::Read,
            'read_at' => now(),
        ]);
    }
}
