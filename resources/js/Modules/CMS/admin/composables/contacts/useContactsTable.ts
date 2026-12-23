import { router } from '@inertiajs/react';
import type { ColumnDef, Row } from '@tanstack/react-table';
import { getCoreRowModel, useReactTable } from '@tanstack/react-table';
import { useRef } from 'react';
import { toast } from 'sonner';

import { useDidUpdate } from '@/Core/Admin/composables/useDidUpdate';

import type {
    Contact,
    ContactFilters,
    ContactPaginated,
} from '../../types/contacts/contact';

interface UseContactsTableOptions {
    contacts: ContactPaginated;
    filters?: ContactFilters;
    columns: ColumnDef<Contact>[];
}

const SEARCH_DEBOUNCE_MS = 400;

/** Builds and drives the contact messages datatable: tanstack-table for presentation (selection), Inertia `router.get` for server-side search/filter/sort/pagination. */
export function useContactsTable({
    contacts,
    filters,
    columns,
}: UseContactsTableOptions) {
    const searchDebounce = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    );

    const visit = (query: Partial<ContactFilters> & { page?: number }) => {
        router.get(
            '/admin/cms/contacts',
            {
                search: filters?.search || undefined,
                status: filters?.status || undefined,
                topic: filters?.topic || undefined,
                sort_by: filters?.sort_by ?? 'created_at',
                sort_direction: filters?.sort_direction ?? 'desc',
                per_page: contacts.per_page,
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

    const setStatus = (status: ContactFilters['status']) =>
        visit({ status: status || undefined });

    const setPerPage = (perPage: number) => visit({ per_page: perPage });

    const goToPage = (page: number) => visit({ page });

    const toggleSort = (columnId: string) => {
        const nextDirection =
            filters?.sort_by === columnId && filters?.sort_direction === 'asc'
                ? 'desc'
                : 'asc';
        visit({ sort_by: columnId, sort_direction: nextDirection });
    };

    const deleteRow = (
        row: Row<Contact>,
        options?: { onFinish?: () => void },
    ) => {
        router.delete(`/admin/cms/contacts/${row.original.id}`, {
            preserveScroll: true,
            onSuccess: () =>
                toast.success('Contact message deleted successfully'),
            onError: () => toast.error('Failed to delete contact message'),
            onFinish: options?.onFinish,
        });
    };

    const deleteRows = async (rows: Row<Contact>[]) => {
        for (const row of rows) {
            await new Promise<void>((resolve) => {
                router.delete(`/admin/cms/contacts/${row.original.id}`, {
                    preserveScroll: true,
                    onFinish: () => resolve(),
                });
            });
        }

        toast.success('Selected contact messages deleted successfully');
    };

    const toggleRead = (row: Row<Contact>) => {
        router.post(
            `/admin/cms/contacts/${row.original.id}/toggle-read`,
            {},
            {
                preserveScroll: true,
                onError: () => toast.error('Failed to update contact message'),
            },
        );
    };

    const table = useReactTable({
        data: contacts.data,
        columns,
        meta: {
            deleteRow,
            deleteRows,
            toggleRead,
        },
        getCoreRowModel: getCoreRowModel(),
        enableRowSelection: true,
    });

    useDidUpdate(() => table.resetRowSelection(), [contacts.data]);

    return {
        table,
        rows: table.getRowModel().rows,
        setSearch,
        setStatus,
        setPerPage,
        goToPage,
        toggleSort,
    };
}
