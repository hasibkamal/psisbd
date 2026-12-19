import { Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/20/solid';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { PrinterIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type {
    Row,
    SortDirection,
    Table as TableType,
} from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import clsx from 'clsx';
import type { ReactNode } from 'react';
import { Fragment, useState } from 'react';

import {
    Button,
    Card,
    GhostSpinner,
    Input,
    Select,
    TBody,
    Table,
    TableSortIcon,
    Td,
    Th,
    THead,
    Tr,
} from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { getUserAgentBrowser } from '@/Core/Admin/utils/get-user-agent-browser';

import type {
    ProductCategory,
    ProductCategoryFilters,
} from '../../types/categories/category';
import type { StatusOption } from '../../types/categories/category-form';
import { ProductCategoryCreateForm } from './ProductCategoryCreateForm';

const isSafari = getUserAgentBrowser() === 'Safari';

const SORTABLE_COLUMNS = new Set(['name', 'sort_order']);

interface ProductCategoryTableProps {
    table: TableType<ProductCategory>;
    rows: Row<ProductCategory>[];
    filters?: ProductCategoryFilters;
    onToggleSort: (columnId: string) => void;
    onSearch: (value: string) => void;
    defaultSearch?: string;
    statuses: StatusOption[];
    onFlagChange: (flag: string | undefined) => void;
    children?: ReactNode;
}

export function ProductCategoryTable({
    table,
    rows,
    filters,
    onToggleSort,
    onSearch,
    defaultSearch,
    statuses,
    onFlagChange,
    children,
}: ProductCategoryTableProps) {
    const [search, setSearch] = useState(defaultSearch ?? '');
    const hasActiveFilters =
        !!search || !!filters?.active || !!filters?.featured;

    return (
        <>
            <div className="table-toolbar">
                <div className="transition-content flex items-center justify-between gap-4 px-(--margin-x) pt-4 pb-1">
                    <div className="min-w-0">
                        <h2 className="truncate text-xl font-medium tracking-wide text-gray-800">
                            Product Categories
                        </h2>
                    </div>

                    <ProductCategoryCreateForm statuses={statuses} />
                </div>
            </div>

            <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                <Card className="relative flex grow flex-col">
                    <div className="categories-table-wrapper table-wrapper min-w-full grow overflow-x-auto">
                        <Table
                            hoverable
                            className="categories-table w-full text-left rtl:text-right"
                        >
                            <THead>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <Fragment key={headerGroup.id}>
                                        <Tr className="border-b-0 bg-white dark:bg-gray-800">
                                            {headerGroup.headers.map(
                                                (header) => (
                                                    <Th
                                                        key={`${header.id}-filter`}
                                                        className="border-b-0 bg-white pt-4 pb-4 dark:bg-gray-800"
                                                    >
                                                        {header.column.id ===
                                                            'name' && (
                                                            <Input
                                                                value={search}
                                                                onChange={(
                                                                    e,
                                                                ) => {
                                                                    setSearch(
                                                                        e.target
                                                                            .value,
                                                                    );
                                                                    table.setGlobalFilter(
                                                                        e.target
                                                                            .value,
                                                                    );
                                                                    onSearch(
                                                                        e.target
                                                                            .value,
                                                                    );
                                                                }}
                                                                prefix={
                                                                    <MagnifyingGlassIcon className="size-4" />
                                                                }
                                                                classNames={{
                                                                    root: 'w-full',
                                                                    input: 'h-8 border-gray-300 text-xs ring-primary-500/50 focus:ring-2',
                                                                }}
                                                                placeholder="Search..."
                                                            />
                                                        )}

                                                        {header.column.id ===
                                                            'status' && (
                                                            <Select
                                                                value={
                                                                    (filters?.active &&
                                                                        `active:${filters.active}`) ||
                                                                    (filters?.featured &&
                                                                        `featured:${filters.featured}`) ||
                                                                    ''
                                                                }
                                                                onChange={(e) =>
                                                                    onFlagChange(
                                                                        e.target
                                                                            .value ||
                                                                            undefined,
                                                                    )
                                                                }
                                                                data={[
                                                                    {
                                                                        value: '',
                                                                        label: 'All',
                                                                    },
                                                                    {
                                                                        value: 'active:1',
                                                                        label: 'Active',
                                                                    },
                                                                    {
                                                                        value: 'active:0',
                                                                        label: 'Inactive',
                                                                    },
                                                                    {
                                                                        value: 'featured:1',
                                                                        label: 'Featured',
                                                                    },
                                                                    {
                                                                        value: 'featured:0',
                                                                        label: 'Not featured',
                                                                    },
                                                                ]}
                                                                classNames={{
                                                                    select: 'h-8 border-gray-300 px-2 py-1 text-xs ring-primary-500/50 focus:ring-2',
                                                                }}
                                                            />
                                                        )}

                                                        {header.column.id ===
                                                            'actions' &&
                                                            hasActiveFilters && (
                                                                <div className="flex justify-end">
                                                                    <Button
                                                                        isIcon
                                                                        component={
                                                                            Link
                                                                        }
                                                                        href="/admin/product-categories"
                                                                        variant="flat"
                                                                        color="error"
                                                                        className="size-8 rounded-md"
                                                                        data-tooltip
                                                                        data-tooltip-content="Reset Filters"
                                                                    >
                                                                        <XMarkIcon className="size-5" />
                                                                    </Button>
                                                                </div>
                                                            )}
                                                    </Th>
                                                ),
                                            )}
                                        </Tr>
                                        <Tr>
                                            {headerGroup.headers.map(
                                                (header) => {
                                                    const sortable =
                                                        SORTABLE_COLUMNS.has(
                                                            header.column.id,
                                                        );
                                                    const sorted:
                                                        | SortDirection
                                                        | false =
                                                        filters?.sort_by ===
                                                        header.column.id
                                                            ? ((filters.sort_direction ??
                                                                  'asc') as SortDirection)
                                                            : false;

                                                    return (
                                                        <Th
                                                            key={header.id}
                                                            className="first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg first:rtl:rounded-tr-lg last:rtl:rounded-tl-lg"
                                                        >
                                                            {sortable ? (
                                                                <div
                                                                    className="flex cursor-pointer items-center space-x-3 select-none"
                                                                    onClick={() =>
                                                                        onToggleSort(
                                                                            header
                                                                                .column
                                                                                .id,
                                                                        )
                                                                    }
                                                                >
                                                                    <span className="flex-1">
                                                                        {header.isPlaceholder
                                                                            ? null
                                                                            : flexRender(
                                                                                  header
                                                                                      .column
                                                                                      .columnDef
                                                                                      .header,
                                                                                  header.getContext(),
                                                                              )}
                                                                    </span>
                                                                    <TableSortIcon
                                                                        sorted={
                                                                            sorted
                                                                        }
                                                                    />
                                                                </div>
                                                            ) : header.isPlaceholder ? null : (
                                                                flexRender(
                                                                    header
                                                                        .column
                                                                        .columnDef
                                                                        .header,
                                                                    header.getContext(),
                                                                )
                                                            )}
                                                        </Th>
                                                    );
                                                },
                                            )}
                                        </Tr>
                                    </Fragment>
                                ))}
                            </THead>
                            <TBody>
                                {rows.map((row) => (
                                    <Tr
                                        key={row.id}
                                        className={clsx(
                                            'relative border-y border-transparent border-b-gray-200',
                                            row.getIsSelected() &&
                                                !isSafari &&
                                                'row-selected after:pointer-events-none after:absolute after:inset-0 after:z-2 after:h-full after:w-full after:border-3 after:border-transparent after:bg-primary-500/10 ltr:after:border-l-primary-500 rtl:after:border-r-primary-500',
                                        )}
                                    >
                                        {row.getVisibleCells().map((cell) => (
                                            <Td
                                                key={cell.id}
                                                className="relative"
                                            >
                                                {flexRender(
                                                    cell.column.columnDef.cell,
                                                    cell.getContext(),
                                                )}
                                            </Td>
                                        ))}
                                    </Tr>
                                ))}
                            </TBody>
                        </Table>
                    </div>

                    {children}
                </Card>
            </div>
        </>
    );
}

export function SelectedRowsActions({
    table,
}: {
    table: TableType<ProductCategory>;
}) {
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
                            {can('product.category.delete') && (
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
