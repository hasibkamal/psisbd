import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type {
    Slider,
    SliderFilters,
    SliderPaginated,
} from '../../types/sliders/slider';

interface UseSlidersTableOptions {
    sliders: SliderPaginated;
    filters?: SliderFilters;
    columns: ColumnDef<Slider>[];
    onEdit?: (row: Row<Slider>) => void;
}

const SEARCH_DEBOUNCE_MS = 400;

/** Builds and drives the sliders datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/sort/pagination. */
export function useSlidersTable({
    sliders,
    filters,
    columns,
    onEdit,
}: UseSlidersTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<SliderFilters>) => {
        router.get(
            '/admin/cms/sliders',
            {
                search: filters?.search,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: sliders.per_page,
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

    const goToPage = (page: number) => {
        router.get(
            '/admin/cms/sliders',
            {
                search: filters?.search,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: sliders.per_page,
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
        row: Row<Slider>,
        options?: { onFinish?: () => void },
    ) => {
        router.delete(`/admin/cms/sliders/${row.original.id}`, {
            onSuccess: () => toast.success('Slider deleted successfully'),
            onError: () => toast.error('Failed to delete slider'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<Slider>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`/admin/cms/sliders/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected sliders deleted successfully');
    };

    const table = useReactTable({
        data: sliders.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            editRow: onEdit,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [sliders.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        goToPage,
        toggleSort,
    };
}
