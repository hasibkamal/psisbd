import { Head } from '@inertiajs/react';

import React from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/error-logs/columns';
import { ErrorLogTable } from '../../components/error-logs/ErrorLogTable';
import { useErrorLogsTable } from '../../composables/error-logs/useErrorLogsTable';
import type {
    ErrorLogFilters,
    ErrorLogPaginated,
} from '../../types/error-logs/error-log';

interface Props {
    errorLogs: ErrorLogPaginated;
    filters?: ErrorLogFilters;
}

export default function AdminErrorLogsIndex({ errorLogs, filters }: Props) {
    const { table, rows, setSearch, setPerPage, goToPage, toggleSort } =
        useErrorLogsTable({
            errorLogs,
            filters,
            columns,
        });

    return (
        <>
            <Head title="Error Logs" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ErrorLogTable
                        table={table}
                        rows={rows}
                        filters={filters}
                        onToggleSort={toggleSort}
                        onSearch={setSearch}
                        defaultSearch={filters?.search}
                    >
                        {rows.length > 0 && (
                            <div className="px-4 pb-4 sm:px-5 sm:pt-4">
                                <PaginationSection
                                    meta={{
                                        current_page: errorLogs.current_page,
                                        last_page: errorLogs.last_page,
                                        per_page: errorLogs.per_page,
                                        total: errorLogs.total,
                                        from: errorLogs.from,
                                        to: errorLogs.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No error logs found
                                </p>
                            </div>
                        )}
                    </ErrorLogTable>
                </div>
            </div>
        </>
    );
}

AdminErrorLogsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
