import {
    ChatBubbleLeftRightIcon,
    CubeIcon,
    WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';
import type { ComponentType } from 'react';

import type { ColorType } from '@/Core/Admin/utils/colors';
import type { CatalogStatus } from '../../types/dashboard';

/** Mirrors the backend Product/Consultation/Service status enums, which share these cases. */
export const CATALOG_STATUSES: {
    key: CatalogStatus;
    label: string;
    color: ColorType;
}[] = [
    { key: 'published', label: 'Published', color: 'success' },
    { key: 'submitted', label: 'Submitted', color: 'secondary' },
    { key: 'draft', label: 'Draft', color: 'neutral' },
    { key: 'inactive', label: 'Inactive', color: 'error' },
];

export function findStatus(status: CatalogStatus | null) {
    return CATALOG_STATUSES.find(({ key }) => key === status);
}

export type CatalogType = 'products' | 'consultations' | 'services';

export interface CatalogTypeConfig {
    key: CatalogType;
    title: string;
    singular: string;
    href: string;
    createHref: string;
    showHref: (id: number) => string;
    viewPermission: string;
    createPermission: string;
    icon: ComponentType<{ className?: string }>;
    gradient: { from: string; to: string };
}

export const CATALOG_TYPES: Record<CatalogType, CatalogTypeConfig> = {
    products: {
        key: 'products',
        title: 'Products',
        singular: 'Product',
        href: '/admin/products',
        createHref: '/admin/products/create',
        showHref: (id) => `/admin/products/${id}`,
        viewPermission: 'product.view',
        createPermission: 'product.create',
        icon: CubeIcon,
        gradient: { from: '#0245ae', to: '#00215f' },
    },
    consultations: {
        key: 'consultations',
        title: 'Consultations',
        singular: 'Consultation',
        href: '/admin/consultations',
        createHref: '/admin/consultations/create',
        showHref: (id) => `/admin/consultations/${id}`,
        viewPermission: 'product.consultation.view',
        createPermission: 'product.consultation.create',
        icon: ChatBubbleLeftRightIcon,
        gradient: { from: '#029ea3', to: '#035d66' },
    },
    services: {
        key: 'services',
        title: 'Services',
        singular: 'Service',
        href: '/admin/services',
        createHref: '/admin/services/create',
        showHref: (id) => `/admin/services/${id}`,
        viewPermission: 'product.service.view',
        createPermission: 'product.service.create',
        icon: WrenchScrewdriverIcon,
        gradient: { from: '#01328a', to: '#037e86' },
    },
};

export function formatDate(value: string | null): string {
    return value
        ? new Date(value).toLocaleDateString(undefined, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
          })
        : '-';
}
