import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type {
    Consultation,
    ConsultationFilters,
    ConsultationPaginated,
    ConsultationStatus,
} from '../../types/consultations/consultation';

const SEARCH_DEBOUNCE_MS = 400;
const BASE_URL = '/admin/consultations';

interface UseConsultationsTableOptions {
    consultations: ConsultationPaginated;
    filters?: ConsultationFilters;
    columns: ColumnDef<Consultation>[];
}

/** Builds and drives the consultations datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/sort/pagination. */
export function useConsultationsTable({
    consultations,
    filters,
    columns,
}: UseConsultationsTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<ConsultationFilters> & { page?: number }) => {
        router.get(
            BASE_URL,
            {
                search: filters?.search,
                status: filters?.status,
                featured: filters?.featured,
                sort_by: filters?.sort_by ?? 'id',
                sort_direction: filters?.sort_direction ?? 'desc',
                per_page: consultations.per_page,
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

    const setStatus = (status: ConsultationStatus | 'all') =>
        visit({ status: status === 'all' ? undefined : status });

    const setFlag = (flag: string | undefined) => {
        const [key, value] = flag?.split(':') ?? [];

        visit({
            featured: key === 'featured' ? (value as '1' | '0') : undefined,
        });
    };

    const goToPage = (page: number) => visit({ page });

    const toggleSort = (columnId: string) => {
        const nextDirection =
            filters?.sort_by === columnId && filters?.sort_direction === 'asc'
                ? 'desc'
                : 'asc';
        visit({ sort_by: columnId, sort_direction: nextDirection });
    };

    const deleteRow = (
        row: Row<Consultation>,
        options?: { onFinish?: () => void },
    ) => {
        router.delete(`${BASE_URL}/${row.original.id}`, {
            onSuccess: () => toast.success('Consultation deleted successfully'),
            onError: () => toast.error('Failed to delete consultation'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<Consultation>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`${BASE_URL}/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected consultations deleted successfully');
    };

    const publishRow = (
        row: Row<Consultation>,
        options?: { onFinish?: () => void },
    ) => {
        router.post(
            `${BASE_URL}/${row.original.id}/publish`,
            {},
            {
                onSuccess: () =>
                    toast.success('Consultation published successfully'),
                onError: () => toast.error('Failed to publish consultation'),
                onFinish: options?.onFinish,
            },
        );
    };

    const table = useReactTable({
        data: consultations.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            publishRow,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [consultations.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        setStatus,
        setFlag,
        goToPage,
        toggleSort,
    };
}
