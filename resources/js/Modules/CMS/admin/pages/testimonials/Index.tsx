import { Head } from '@inertiajs/react';

import React, { useState } from 'react';

import { PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/testimonials/columns';
import { TestimonialForm } from '../../components/testimonials/TestimonialForm';
import {
    SelectedRowsActions,
    TestimonialTable,
} from '../../components/testimonials/TestimonialTable';
import { useTestimonialsTable } from '../../composables/testimonials/useTestimonialsTable';
import type {
    Testimonial,
    TestimonialFilters,
    TestimonialPaginated,
} from '../../types/testimonials/testimonial';

interface Props {
    testimonials: TestimonialPaginated;
    filters?: TestimonialFilters;
}

export default function AdminTestimonialsIndex({
    testimonials,
    filters,
}: Props) {
    const [editingTestimonial, setEditingTestimonial] =
        useState<Testimonial | null>(null);
    const { table, rows, setSearch, setPerPage, goToPage, toggleSort } =
        useTestimonialsTable({
            testimonials,
            filters,
            columns,
            onEdit: (row) => setEditingTestimonial(row.original),
        });

    return (
        <>
            <Head title="Testimonials" />
            <div className="space-y-6 pb-5">
                <div className="flex h-full w-full flex-col">
                    <TestimonialTable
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
                                        current_page: testimonials.current_page,
                                        last_page: testimonials.last_page,
                                        per_page: testimonials.per_page,
                                        total: testimonials.total,
                                        from: testimonials.from,
                                        to: testimonials.to,
                                    }}
                                    onPageChange={goToPage}
                                    onPerPageChange={setPerPage}
                                />
                            </div>
                        )}

                        {rows.length === 0 && (
                            <div className="py-8 text-center">
                                <p className="text-gray-600">
                                    No testimonials found
                                </p>
                            </div>
                        )}
                    </TestimonialTable>
                    <SelectedRowsActions table={table} />
                </div>
            </div>

            <TestimonialForm
                mode="edit"
                testimonial={editingTestimonial}
                onClose={() => setEditingTestimonial(null)}
            />
        </>
    );
}

AdminTestimonialsIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
