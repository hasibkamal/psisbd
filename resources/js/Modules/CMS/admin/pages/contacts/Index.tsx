import { Head } from '@inertiajs/react';

import React from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/contacts/columns';
import {
    ContactTable,
    SelectedRowsActions,
} from '../../components/contacts/ContactTable';
import { useContactsTable } from '../../composables/contacts/useContactsTable';
import type {
    ContactFilters,
    ContactPaginated,
} from '../../types/contacts/contact';

interface Props {
    contacts: ContactPaginated;
    filters?: ContactFilters;
}

export default function AdminContactsIndex({ contacts, filters }: Props) {
    const {
        table,
        rows,
        setSearch,
        setStatus,
        setPerPage,
        goToPage,
        toggleSort,
    } = useContactsTable({ contacts, filters, columns });

    return (
        <>
            <Head title="Contact Messages" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ContactTable
                        table={table}
                        rows={rows}
                        filters={filters}
                        onToggleSort={toggleSort}
                        onSearch={setSearch}
                        onStatusChange={setStatus}
                        defaultSearch={filters?.search}
                    >
                        {rows.length > 0 && (
                            <div className="px-4 pb-4 sm:px-5 sm:pt-4">
                                <PaginationSection
                                    meta={{
                                        current_page: contacts.current_page,
                                        last_page: contacts.last_page,
                                        per_page: contacts.per_page,
                                        total: contacts.total,
                                        from: contacts.from,
                                        to: contacts.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No contact messages found
                                </p>
                            </div>
                        )}
                    </ContactTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>
        </>
    );
}

AdminContactsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
