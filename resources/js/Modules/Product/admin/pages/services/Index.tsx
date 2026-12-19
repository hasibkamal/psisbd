import { Head } from '@inertiajs/react';
import React from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/services/columns';
import {
    ServiceTable,
    SelectedRowsActions,
} from '../../components/services/ServiceTable';
import { useServicesTable } from '../../composables/services/useServicesTable';
import type {
    ServiceFilters,
    ServicePaginated,
    ServiceStats,
} from '../../types/services/service';

interface Props {
    services: ServicePaginated;
    stats: ServiceStats;
    filters?: ServiceFilters;
}

export default function AdminServicesIndex({
    services,
    stats,
    filters,
}: Props) {
    const {
        table,
        rows,
        setSearch,
        setPerPage,
        setStatus,
        setFlag,
        goToPage,
        toggleSort,
    } = useServicesTable({ services, filters, columns });

    return (
        <>
            <Head title="Services" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ServiceTable
                        table={table}
                        rows={rows}
                        filters={filters}
                        onToggleSort={toggleSort}
                        onSearch={setSearch}
                        defaultSearch={filters?.search}
                        status={filters?.status ?? 'all'}
                        onStatusChange={setStatus}
                        onFlagChange={setFlag}
                        stats={stats}
                    >
                        {rows.length > 0 && (
                            <div className="px-4 pb-4 sm:px-5 sm:pt-4">
                                <PaginationSection
                                    meta={{
                                        current_page: services.current_page,
                                        last_page: services.last_page,
                                        per_page: services.per_page,
                                        total: services.total,
                                        from: services.from,
                                        to: services.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No services found
                                </p>
                            </div>
                        )}
                    </ServiceTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>
        </>
    );
}

AdminServicesIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
