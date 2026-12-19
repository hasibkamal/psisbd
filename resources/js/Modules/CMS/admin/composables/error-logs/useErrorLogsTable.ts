import { router } from '@inertiajs/react';
import type { ColumnDef } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';

import type {
    ErrorLog,
    ErrorLogFilters,
    ErrorLogPaginated,
} from '../../types/error-logs/error-log';

interface UseErrorLogsTableOptions {
    errorLogs: ErrorLogPaginated;
    filters?: ErrorLogFilters;
    columns: ColumnDef<ErrorLog>[];
}

const SEARCH_DEBOUNCE_MS = 400;

/** Builds the error logs datatable: tanstack-table for presentation, Inertia `router.get` for server-side search/sort/pagination. */
export function useErrorLogsTable({
    errorLogs,
    filters,
    columns,
}: UseErrorLogsTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<ErrorLogFilters> & { page?: number }) => {
        router.get(
            '/admin/cms/error-logs',
            {
                search: filters?.search,
                sort_by: filters?.sort_by ?? 'created_at',
                sort_direction: filters?.sort_direction ?? 'desc',
                per_page: errorLogs.per_page,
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

    const goToPage = (page: number) => visit({ page });

    const toggleSort = (columnId: string) => {
        const nextDirection =
            filters?.sort_by === columnId && filters?.sort_direction === 'asc'
                ? 'desc'
                : 'asc';
        visit({ sort_by: columnId, sort_direction: nextDirection });
    };

    const table = useReactTable({
        data: errorLogs.data,
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setPerPage,
        goToPage,
        toggleSort,
    };
}
