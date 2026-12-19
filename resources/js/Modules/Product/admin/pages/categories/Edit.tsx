import { Head, router } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { ProductCategoryEditForm } from '../../components/categories/ProductCategoryEditForm';
import type { ProductCategory } from '../../types/categories/category';
import type { StatusOption } from '../../types/categories/category-form';

interface Props {
    category: ProductCategory;
    statuses: StatusOption[];
}

export default function AdminCategoriesEdit({ category, statuses }: Props) {
    return (
        <>
            <Head title={`Edit ${category.name}`} />
            <ProductCategoryEditForm
                category={category}
                statuses={statuses}
                onClose={() => router.visit('/admin/product-categories')}
            />
        </>
    );
}

AdminCategoriesEdit.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;