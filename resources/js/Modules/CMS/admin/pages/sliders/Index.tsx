import { Head } from '@inertiajs/react';

import React, { useState } from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/sliders/columns';
import { SliderEditForm } from '../../components/sliders/SliderEditForm';
import {
    SelectedRowsActions,
    SliderTable,
} from '../../components/sliders/SliderTable';
import { useSlidersTable } from '../../composables/sliders/useSlidersTable';
import type {
    Slider,
    SliderFilters,
    SliderPaginated,
} from '../../types/sliders/slider';

interface Props {
    sliders: SliderPaginated;
    filters?: SliderFilters;
}

export default function AdminSlidersIndex({ sliders, filters }: Props) {
    const [editingSlider, setEditingSlider] = useState<Slider | null>(null);
    const { table, rows, setSearch, setPerPage, goToPage, toggleSort } =
        useSlidersTable({
            sliders,
            filters,
            columns,
            onEdit: (row) => setEditingSlider(row.original),
        });

    return (
        <>
            <Head title="Sliders" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <SliderTable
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
                                        current_page: sliders.current_page,
                                        last_page: sliders.last_page,
                                        per_page: sliders.per_page,
                                        total: sliders.total,
                                        from: sliders.from,
                                        to: sliders.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No sliders found
                                </p>
                            </div>
                        )}
                    </SliderTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>

            <SliderEditForm
                slider={editingSlider}
                onClose={() => setEditingSlider(null)}
            />
        </>
    );
}

AdminSlidersIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
