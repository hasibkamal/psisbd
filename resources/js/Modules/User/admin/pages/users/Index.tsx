import { Head } from '@inertiajs/react';
import clsx from 'clsx';
import React from 'react';

import { Box, Card, PaginationSection } from '@/Core/Admin/components';
import AdminLayout from '@/Core/Layouts/AdminLayout';

import { columns } from '../../components/users/columns';
import {
    SelectedRowsActions,
    Toolbar,
} from '../../components/users/TableControls';
import { GridView, ListView } from '../../components/users/Views';
import { useUsersTable } from '../../composables/users/useUsersTable';
import type {
    UserProfileFilters,
    UserProfilePaginated,
} from '../../types/users/user-profile';

interface AdminUsersIndexProps {
    users: UserProfilePaginated;
    filters?: UserProfileFilters;
}

export default function AdminUsersIndex({
    users,
    filters,
}: AdminUsersIndexProps) {
    const {
        table,
        rows,
        viewType,
        setSearch,
        setPerPage,
        goToPage,
        toggleSort,
    } = useUsersTable({ users, filters, columns });

    const WrapComponent = viewType === 'list' ? Card : Box;

    return (
        <>
            <Head title="Users" />

            <div className="transition-content w-full pb-5">
                <div className="flex h-full w-full flex-col">
                    <Toolbar
                        table={table}
                        onSearch={setSearch}
                        defaultSearch={filters?.search}
                        viewType={viewType}
                    />

                    <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                        <WrapComponent className="relative flex grow flex-col">
                            {viewType === 'list' && (
                                <ListView
                                    table={table}
                                    rows={rows}
                                    filters={filters}
                                    onToggleSort={toggleSort}
                                />
                            )}

                            {viewType === 'grid' && (
                                <GridView table={table} rows={rows} />
                            )}

                            {rows.length > 0 && (
                                <div
                                    className={clsx(
                                        'pb-4 sm:pt-4',
                                        viewType === 'list'
                                            ? 'px-4 sm:px-5'
                                            : 'mt-3',
                                        !(
                                            table.getIsSomeRowsSelected() ||
                                            table.getIsAllRowsSelected()
                                        ) && 'pt-4',
                                    )}
                                >
                                    <PaginationSection
                                        meta={{
                                            current_page: users.current_page,
                                            last_page: users.last_page,
                                            per_page: users.per_page,
                                            total: users.total,
                                            from: users.from,
                                            to: users.to,
                                        }}
                                        onPageChange={goToPage}
                                        onPerPageChange={setPerPage}
                                    />
                                </div>
                            )}

                            {rows.length === 0 && (
                                <div className="py-8 text-center">
                                    <p className="text-gray-600">
                                        No users found
                                    </p>
                                </div>
                            )}
                        </WrapComponent>
                        <SelectedRowsActions table={table} />
                    </div>
                </div>
            </div>
        </>
    );
}

AdminUsersIndex.layout = (page: React.ReactNode) => (
    <AdminLayout>{page}</AdminLayout>
);
