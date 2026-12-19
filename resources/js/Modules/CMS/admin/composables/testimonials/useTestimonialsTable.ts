import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type {
    Testimonial,
    TestimonialFilters,
    TestimonialPaginated,
} from '../../types/testimonials/testimonial';

interface UseTestimonialsTableOptions {
    testimonials: TestimonialPaginated;
    filters?: TestimonialFilters;
    columns: ColumnDef<Testimonial>[];
    onEdit?: (row: Row<Testimonial>) => void;
}

const SEARCH_DEBOUNCE_MS = 400;

/** Builds and drives the testimonials datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/sort/pagination. */
export function useTestimonialsTable({
    testimonials,
    filters,
    columns,
    onEdit,
}: UseTestimonialsTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<TestimonialFilters>) => {
        router.get(
            '/admin/cms/testimonials',
            {
                search: filters?.search,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: testimonials.per_page,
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
            '/admin/cms/testimonials',
            {
                search: filters?.search,
                sort_by: filters?.sort_by ?? 'sort_order',
                sort_direction: filters?.sort_direction ?? 'asc',
                per_page: testimonials.per_page,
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
        row: Row<Testimonial>,
        options?: { onFinish?: () => void },
    ) => {
        router.delete(`/admin/cms/testimonials/${row.original.id}`, {
            onSuccess: () => toast.success('Testimonial deleted successfully'),
            onError: () => toast.error('Failed to delete testimonial'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<Testimonial>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`/admin/cms/testimonials/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected testimonials deleted successfully');
    };

    const table = useReactTable({
        data: testimonials.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            editRow: onEdit,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [testimonials.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        goToPage,
        toggleSort,
    };
}
