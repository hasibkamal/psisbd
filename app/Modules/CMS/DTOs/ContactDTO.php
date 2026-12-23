<?php

namespace App\Modules\CMS\DTOs;

readonly class ContactDTO
{
    public function __construct(
        public string $topic,
        public string $name,
        public string $email,
        public string $message,
        public ?string $company = null,
        public ?string $phone = null,
        public ?string $ip_address = null,
        public ?string $user_agent = null,
    ) {}

    /**
     * @param  array<string, mixed>  $data
     */
    public static function fromArray(array $data): self
    {
        return new self(
            topic: $data['topic'],
            name: $data['name'],
            email: $data['email'],
            message: $data['message'],
            company: $data['company'] ?? null,
            phone: $data['phone'] ?? null,
            ip_address: $data['ip_address'] ?? null,
            user_agent: isset($data['user_agent']) ? mb_substr((string) $data['user_agent'], 0, 500) : null,
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'topic' => $this->topic,
            'name' => $this->name,
            'email' => $this->email,
            'message' => $this->message,
            'company' => $this->company,
            'phone' => $this->phone,
            'ip_address' => $this->ip_address,
            'user_agent' => $this->user_agent,
        ];
    }
}
