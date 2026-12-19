import { Head } from '@inertiajs/react';

import React from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/products/columns';
import {
    ProductTable,
    SelectedRowsActions,
} from '../../components/products/ProductTable';
import { useProductsTable } from '../../composables/products/useProductsTable';
import type {
    ProductCategory,
    ProductFilters,
    ProductPaginated,
    ProductStats,
} from '../../types/products/product';

interface Props {
    products: ProductPaginated;
    stats: ProductStats;
    filters?: ProductFilters;
    categories: ProductCategory[];
}

export default function AdminProductsIndex({
    products,
    stats,
    filters,
    categories,
    ...props
}: Props) {
    const {
        table,
        rows,
        setSearch,
        setPerPage,
        setStatus,
        setCategory,
        setFlag,
        goToPage,
        toggleSort,
    } = useProductsTable({ products, filters, columns });

    return (
        <>
            <Head title="Products" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ProductTable
                        table={table}
                        rows={rows}
                        filters={filters}
                        onToggleSort={toggleSort}
                        onSearch={setSearch}
                        defaultSearch={filters?.search}
                        status={filters?.status ?? 'all'}
                        onStatusChange={setStatus}
                        onCategoryChange={setCategory}
                        onFlagChange={setFlag}
                        stats={stats}
                        categories={categories}
                        {...props}
                    >
                        {rows.length > 0 && (
                            <div className="px-4 pb-4 sm:px-5 sm:pt-4">
                                <PaginationSection
                                    meta={{
                                        current_page: products.current_page,
                                        last_page: products.last_page,
                                        per_page: products.per_page,
                                        total: products.total,
                                        from: products.from,
                                        to: products.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No products found
                                </p>
                            </div>
                        )}
                    </ProductTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>
        </>
    );
}

AdminProductsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
