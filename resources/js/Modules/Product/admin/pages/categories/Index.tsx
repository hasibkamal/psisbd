import { Head } from '@inertiajs/react';

import React, { useState } from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/categories/columns';
import { ProductCategoryEditForm } from '../../components/categories/ProductCategoryEditForm';
import {
    ProductCategoryTable,
    SelectedRowsActions,
} from '../../components/categories/ProductCategoryTable';
import { useCategoriesTable } from '../../composables/categories/useCategoriesTable';
import type {
    ProductCategory,
    ProductCategoryFilters,
    ProductCategoryPaginated,
} from '../../types/categories/category';
import type { StatusOption } from '../../types/categories/category-form';

interface Props {
    categories: ProductCategoryPaginated;
    filters?: ProductCategoryFilters;
    statuses: StatusOption[];
}

export default function AdminCategoriesIndex({
    categories,
    filters,
    statuses,
}: Props) {
    const [editingCategory, setEditingCategory] =
        useState<ProductCategory | null>(null);
    const {
        table,
        rows,
        setSearch,
        setPerPage,
        setFlag,
        goToPage,
        toggleSort,
    } = useCategoriesTable({
        categories,
        filters,
        columns,
        onEdit: (row) => setEditingCategory(row.original),
    });

    return (
        <>
            <Head title="Product Categories" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ProductCategoryTable
                        table={table}
                        rows={rows}
                        filters={filters}
                        onToggleSort={toggleSort}
                        onSearch={setSearch}
                        defaultSearch={filters?.search}
                        statuses={statuses}
                        onFlagChange={setFlag}
                    >
                        {rows.length > 0 && (
                            <div className="px-4 pb-4 sm:px-5 sm:pt-4">
                                <PaginationSection
                                    meta={{
                                        current_page: categories.current_page,
                                        last_page: categories.last_page,
                                        per_page: categories.per_page,
                                        total: categories.total,
                                        from: categories.from,
                                        to: categories.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No categories found
                                </p>
                            </div>
                        )}
                    </ProductCategoryTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>

            <ProductCategoryEditForm
                category={editingCategory}
                statuses={statuses}
                onClose={() => setEditingCategory(null)}
            />
        </>
    );
}

AdminCategoriesIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
