import { Head } from '@inertiajs/react';
import React from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/consultations/columns';
import {
    ConsultationTable,
    SelectedRowsActions,
} from '../../components/consultations/ConsultationTable';
import { useConsultationsTable } from '../../composables/consultations/useConsultationsTable';
import type {
    ConsultationFilters,
    ConsultationPaginated,
    ConsultationStats,
} from '../../types/consultations/consultation';

interface Props {
    consultations: ConsultationPaginated;
    stats: ConsultationStats;
    filters?: ConsultationFilters;
}

export default function AdminConsultationsIndex({
    consultations,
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
    } = useConsultationsTable({ consultations, filters, columns });

    return (
        <>
            <Head title="Consultations" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <ConsultationTable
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
                                        current_page:
                                            consultations.current_page,
                                        last_page: consultations.last_page,
                                        per_page: consultations.per_page,
                                        total: consultations.total,
                                        from: consultations.from,
                                        to: consultations.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No consultations found
                                </p>
                            </div>
                        )}
                    </ConsultationTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>
        </>
    );
}

AdminConsultationsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
