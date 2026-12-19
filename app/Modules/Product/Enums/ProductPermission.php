<?php

namespace App\Modules\Product\Enums;

/**
 * Product module permissions.
 */
enum ProductPermission: string
{
    case ProductView = 'product.view';
    case ProductCreate = 'product.create';
    case ProductEdit = 'product.edit';
    case ProductDelete = 'product.delete';
    case ProductPublish = 'product.publish';
    case ProductViewAll = 'product.view-all';

    case ProductCategoryView = 'product.category.view';
    case ProductCategoryCreate = 'product.category.create';
    case ProductCategoryEdit = 'product.category.edit';
    case ProductCategoryDelete = 'product.category.delete';
    case ProductCategoryViewAll = 'product.category.view-all';

    case ConsultationView = 'product.consultation.view';
    case ConsultationCreate = 'product.consultation.create';
    case ConsultationEdit = 'product.consultation.edit';
    case ConsultationDelete = 'product.consultation.delete';
    case ConsultationPublish = 'product.consultation.publish';
    case ConsultationViewAll = 'product.consultation.view-all';

    case ServiceView = 'product.service.view';
    case ServiceCreate = 'product.service.create';
    case ServiceEdit = 'product.service.edit';
    case ServiceDelete = 'product.service.delete';
    case ServicePublish = 'product.service.publish';
    case ServiceViewAll = 'product.service.view-all';

    /**
     * @return array<int, string>
     */
    public static function values(): array
    {
        return array_column(self::cases(), 'value');
    }
}
