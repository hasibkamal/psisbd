import { usePage } from '@inertiajs/react';

export interface SelectOption {
    value: string;
    label: string;
}

export interface CategoryOption {
    id: number;
    name: string;
}

interface ProductFormPageProps {
    [key: string]: unknown;
    categories?: CategoryOption[];
    statuses?: SelectOption[];
}

/** Provides the config-driven select options for the product form from Inertia props. */
export function useProductForm() {
    const { categories = [], statuses = [] } =
        usePage<ProductFormPageProps>().props;

    return {
        categories,
        statuses,
    };
}
