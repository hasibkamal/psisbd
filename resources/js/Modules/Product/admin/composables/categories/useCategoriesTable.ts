import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type { ProductCategory, ProductCategoryFilters, ProductCategoryPaginated } from '../../types/categories/category';

interface UseCategoriesTableOptions {
    categories: ProductCategoryPaginated;
    filters?: ProductCategoryFilters;
    columns: ColumnDef<ProductCategory>[];
    onEdit?: (row: Row<ProductCategory>) => void;
}

const SEARCH_DEBOUNCE_MS = 400;

/** Builds and drives the categories datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/sort/pagination. */
export function useCategoriesTable({ categories, filters, columns, onEdit }: UseCategoriesTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    const visit = (query: Partial<ProductCategoryFilters>) => {
        router.get(
            '/admin/product-categories',
            {
                search: filters?.search,
                active: filters?.active,
                featured: filters?.featured,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: categories.per_page,
                ...query,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const setSearch = (search: string) => {
        if (searchDebounce.current) {
            clearTimeout(searchDebounce.current);
        }

        searchDebounce.current = setTimeout(() => visit({ search }), SEARCH_DEBOUNCE_MS);
    };

    const setPerPage = (perPage: number) => visit({ per_page: perPage });

    const setFlag = (flag: string | undefined) => {
        const [key, value] = flag?.split(':') ?? [];

        visit({
            active: key === 'active' ? value : undefined,
            featured: key === 'featured' ? value : undefined,
        });
    };

    const goToPage = (page: number) => {
        router.get(
            '/admin/product-categories',
            {
                search: filters?.search,
                active: filters?.active,
                featured: filters?.featured,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: categories.per_page,
                page,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const toggleSort = (columnId: string) => {
        const nextDirection = filters?.sort_by === columnId && filters?.sort_direction === 'asc' ? 'desc' : 'asc';
        visit({ sort_by: columnId, sort_direction: nextDirection });
    };

    const deleteRow = (row: Row<ProductCategory>, options?: { onFinish?: () => void }) => {
        router.delete(`/admin/product-categories/${row.original.id}`, {
            onSuccess: () => toast.success('Category deleted successfully'),
            onError: () => toast.error('Failed to delete category'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<ProductCategory>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`/admin/product-categories/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected categories deleted successfully');
    };

    const table = useReactTable({
        data: categories.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            editRow: onEdit,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [categories.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        setFlag,
        goToPage,
        toggleSort,
    };
}