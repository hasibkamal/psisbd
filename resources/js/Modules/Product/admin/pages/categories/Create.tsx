import { Head, router } from '@inertiajs/react';
import React from 'react';
import AdminLayout from '@/Core/Layouts/AdminLayout';
import { ProductCategoryCreateForm } from '../../components/categories/ProductCategoryCreateForm';
import type { StatusOption } from '../../types/categories/category-form';

interface Props {
    statuses: StatusOption[];
}

export default function AdminCategoriesCreate({ statuses }: Props) {
    return (
        <>
            <Head title="Create Category" />
            <ProductCategoryCreateForm
                defaultOpen
                showTrigger={false}
                onClose={() => router.visit('/admin/product-categories')}
                statuses={statuses}
            />
        </>
    );
}

AdminCategoriesCreate.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);