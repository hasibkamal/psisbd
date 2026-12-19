import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type {
    Product,
    ProductFilters,
    ProductPaginated,
    ProductStatus,
} from '@/Modules/Product/admin';

const SEARCH_DEBOUNCE_MS = 400;

interface UseProductsTableOptions {
    products: ProductPaginated;
    filters?: ProductFilters;
    columns: ColumnDef<Product>[];
}

/** Builds and drives the products datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/sort/pagination. */
export function useProductsTable({
    products,
    filters,
    columns,
}: UseProductsTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<ProductFilters>) => {
        router.get(
            '/admin/products',
            {
                search: filters?.search,
                status: filters?.status,
                category: filters?.category,
                featured: filters?.featured,
                sort_by: filters?.sort_by ?? 'id',
                sort_direction: filters?.sort_direction ?? 'desc',
                per_page: products.per_page,
                ...query,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const setSearch = (search: string) => {
        if (searchDebounce.current) {
            clearTimeout(searchDebounce.current);
        }

        searchDebounce.current = setTimeout(
            () => visit({ search }),
            SEARCH_DEBOUNCE_MS,
        );
    };

    const setPerPage = (perPage: number) => visit({ per_page: perPage });

    const setStatus = (status: ProductStatus | 'all') =>
        visit({ status: status === 'all' ? undefined : status });

    const setCategory = (categoryId: number | string | undefined) =>
        visit({ category: categoryId });

    const setFlag = (flag: string | undefined) => {
        const [key, value] = flag?.split(':') ?? [];

        visit({
            featured: key === 'featured' ? (value as '1' | '0') : undefined,
        });
    };

    const goToPage = (page: number) => {
        router.get(
            '/admin/products',
            {
                search: filters?.search,
                status: filters?.status,
                category: filters?.category,
                featured: filters?.featured,
                sort_by: filters?.sort_by ?? 'id',
                sort_direction: filters?.sort_direction ?? 'desc',
                per_page: products.per_page,
                page,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    const toggleSort = (columnId: string) => {
        const nextDirection =
            filters?.sort_by === columnId && filters?.sort_direction === 'asc'
                ? 'desc'
                : 'asc';
        visit({ sort_by: columnId, sort_direction: nextDirection });
    };

    const deleteRow = (
        row: Row<Product>,
        options?: { onFinish?: () => void },
    ) => {
        router.delete(`/admin/products/${row.original.id}`, {
            onSuccess: () => toast.success('Product deleted successfully'),
            onError: () => toast.error('Failed to delete product'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<Product>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`/admin/products/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected products deleted successfully');
    };

    const publishRow = (
        row: Row<Product>,
        options?: { onFinish?: () => void },
    ) => {
        router.post(
            `/admin/products/${row.original.id}/publish`,
            {},
            {
                onSuccess: () =>
                    toast.success('Product published successfully'),
                onError: () => toast.error('Failed to publish product'),
                onFinish: options?.onFinish,
            },
        );
    };

    const table = useReactTable({
        data: products.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            publishRow,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [products.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        setStatus,
        setCategory,
        setFlag,
        goToPage,
        toggleSort,
    };
}
