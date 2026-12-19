import { Transition } from '@headlessui/react';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';
import { PrinterIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { Table } from '@tanstack/react-table';
import { Fragment, useState } from 'react';

import {
    Button,
    GhostSpinner,
    Input,
    ItemViewTypeSelect,
} from '@/Core/Admin/components';
import type { ItemViewType } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';

import type { UserProfile } from '../../types/users/user-profile';

interface ToolbarProps {
    table: Table<UserProfile>;
    onSearch: (value: string) => void;
    defaultSearch?: string;
    viewType: ItemViewType;
}

export function Toolbar({
    table,
    onSearch,
    defaultSearch,
    viewType,
}: ToolbarProps) {
    const [search, setSearch] = useState(defaultSearch ?? '');
    const { can } = usePermission();

    return (
        <div className="table-toolbar">
            <div className="transition-content flex items-center space-x-4 px-(--margin-x) pt-4">
                <div className="min-w-0">
                    <h2 className="truncate text-xl font-medium tracking-wide text-gray-800">
                        Users
                    </h2>
                </div>
            </div>

            <div className="custom-scrollbar transition-content flex items-center justify-between space-x-4 overflow-x-auto px-(--margin-x) pt-4 pb-1">
                <div className="flex shrink-0 space-x-2">
                    <Input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            table.setGlobalFilter(e.target.value);
                            onSearch(e.target.value);
                        }}
                        prefix={<MagnifyingGlassIcon className="size-4" />}
                        classNames={{
                            root: 'shrink-0',
                            input: 'ring-primary-500/50 text-xs focus:ring-3',
                        }}
                        placeholder="Search name, email, phone..."
                    />

                    <ItemViewTypeSelect table={table} viewType={viewType} />
                </div>

                {can('user.create') && (
                    <Link href="/admin/users/create" className="shrink-0">
                        <Button
                            className="h-8 space-x-1.5 rounded-md px-3 text-xs"
                            color="primary"
                        >
                            <PlusIcon className="size-4" />
                            <span>Create User</span>
                        </Button>
                    </Link>
                )}
            </div>
        </div>
    );
}

export function SelectedRowsActions({ table }: { table: Table<UserProfile> }) {
    const [deleteLoading, setDeleteLoading] = useState(false);
    const { can } = usePermission();
    const selectedRows = table.getSelectedRowModel().rows;

    const handleDeleteRows = async () => {
        if (selectedRows.length <= 0) {
            return;
        }

        setDeleteLoading(true);
        await table.options.meta?.deleteRows?.(selectedRows);
        setDeleteLoading(false);
    };

    return (
        <Transition
            as={Fragment}
            show={table.getIsSomeRowsSelected() || table.getIsAllRowsSelected()}
            enter="transition-all duration-200"
            enterFrom="opacity-0 translate-y-4"
            enterTo="opacity-100 translate-y-0"
            leave="transition-all duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-4"
        >
            <div className="pointer-events-none sticky inset-x-0 bottom-0 z-5 flex items-center justify-end">
                <div className="w-full pt-2">
                    <div className="pointer-events-auto flex items-center justify-between rounded-lg bg-gray-800 px-3 py-2 font-medium text-gray-100 sm:px-4 sm:py-3">
                        <p>
                            <span>{selectedRows.length} Selected</span>
                            <span className="max-sm:hidden">
                                {' '}
                                from {table.getCoreRowModel().rows.length}
                            </span>
                        </p>
                        <div className="flex space-x-1.5">
                            {can('user.delete') && (
                                <Button
                                    onClick={handleDeleteRows}
                                    className="w-7 gap-1.5 rounded-full px-3 py-1.5 text-xs-plus sm:w-auto sm:rounded-sm"
                                    color="error"
                                    disabled={
                                        deleteLoading ||
                                        selectedRows.length <= 0
                                    }
                                >
                                    {deleteLoading ? (
                                        <div className="flex size-4 items-center justify-center">
                                            <GhostSpinner
                                                className="size-3.5 shrink-0 border-2"
                                                variant="soft"
                                            />
                                        </div>
                                    ) : (
                                        <TrashIcon className="size-4 shrink-0" />
                                    )}
                                    <span className="max-sm:hidden">
                                        Delete
                                    </span>
                                </Button>
                            )}
                            <Button
                                className="w-7 gap-1.5 rounded-full px-3 py-1.5 text-xs-plus sm:w-auto sm:rounded-sm"
                                onClick={() => window.print()}
                            >
                                <PrinterIcon className="size-4 shrink-0" />
                                <span className="max-sm:hidden">Print</span>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    );
}
