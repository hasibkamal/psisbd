<?php

namespace App\Modules\CMS\Enums;

/**
 * What a contact form message is about; matches the topic chips on the Contact page.
 */
enum ContactTopic: string
{
    case Products = 'products';
    case Services = 'services';
    case Consultations = 'consultations';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::Products => 'Products & spare parts',
            self::Services => 'Engineering services',
            self::Consultations => 'Consultations',
            self::Other => 'Something else',
        };
    }
}
