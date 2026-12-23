<?php

namespace App\Modules\CMS\Enums;

/**
 * CMS module permissions.
 */
enum CmsPermission: string
{
    case SliderView = 'cms.slider.view';
    case SliderCreate = 'cms.slider.create';
    case SliderEdit = 'cms.slider.edit';
    case SliderDelete = 'cms.slider.delete';
    case TestimonialView = 'cms.testimonial.view';
    case TestimonialCreate = 'cms.testimonial.create';
    case TestimonialEdit = 'cms.testimonial.edit';
    case TestimonialDelete = 'cms.testimonial.delete';
    case ContactView = 'cms.contact.view';
    case ContactEdit = 'cms.contact.edit';
    case ContactDelete = 'cms.contact.delete';
    case ConfigurationView = 'cms.configuration.view';
    case ConfigurationCreate = 'cms.configuration.create';
    case ConfigurationEdit = 'cms.configuration.edit';
    case ConfigurationDelete = 'cms.configuration.delete';
    case ErrorLogView = 'cms.error-log.view';

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
