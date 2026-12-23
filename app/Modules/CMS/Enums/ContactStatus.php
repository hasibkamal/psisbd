<?php

namespace App\Modules\CMS\Enums;

enum ContactStatus: string
{
    case New = 'new';
    case Read = 'read';

    public function label(): string
    {
        return match ($this) {
            self::New => 'New',
            self::Read => 'Read',
        };
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    public static function options(): array
    {
        return array_map(
            static fn (self $case) => ['value' => $case->value, 'label' => $case->label()],
            self::cases(),
        );
    }
}
