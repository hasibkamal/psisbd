import { Transition } from '@headlessui/react';
import {
    CheckBadgeIcon,
    CheckCircleIcon,
    DocumentTextIcon,
    GlobeAltIcon,
    XMarkIcon,
} from '@heroicons/react/20/solid';
import { MagnifyingGlassIcon, PlusIcon } from '@heroicons/react/24/outline';
import { PrinterIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type {
    Row,
    SortDirection,
    Table as TableType,
} from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import clsx from 'clsx';
import type { ElementType, ReactNode } from 'react';
import { Fragment, useState, useMemo } from 'react';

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
    Product,
    ProductFilters,
    ProductStats,
    ProductStatus,
    ProductCategory,
} from '@/Modules/Product/admin';

const isSafari = getUserAgentBrowser() === 'Safari';

const SORTABLE_COLUMNS = new Set(['name', 'sort_order', 'status']);

interface StatusCardConfig {
    value: ProductStatus;
    label: string;
    Icon: ElementType;
    iconClassName: string;
}

const STATUS_CARDS: StatusCardConfig[] = [
    {
        value: 'draft',
        label: 'Draft',
        Icon: DocumentTextIcon,
        iconClassName: 'text-gray-500',
    },
    {
        value: 'submitted',
        label: 'Submitted',
        Icon: CheckBadgeIcon,
        iconClassName: 'text-success',
    },
    {
        value: 'published',
        label: 'Published',
        Icon: GlobeAltIcon,
        iconClassName: 'text-success',
    },
    {
        value: 'inactive',
        label: 'Inactive',
        Icon: CheckCircleIcon,
        iconClassName: 'text-info',
    },
];

interface ProductTableProps {
    table: TableType<Product>;
    rows: Row<Product>[];
    filters?: ProductFilters;
    onToggleSort: (columnId: string) => void;
    onSearch: (value: string) => void;
    defaultSearch?: string;
    status: ProductStatus | 'all';
    onStatusChange: (status: ProductStatus | 'all') => void;
    categories: ProductCategory[];
    onCategoryChange: (id: number | string | undefined) => void;
    onFlagChange: (flag: string | undefined) => void;
    stats: ProductStats;
    children?: ReactNode;
}

export function ProductTable({
    table,
    rows,
    filters,
    onToggleSort,
    onSearch,
    defaultSearch,
    status,
    onStatusChange,
    categories,
    onCategoryChange,
    onFlagChange,
    stats,
    children,
}: ProductTableProps) {
    const [search, setSearch] = useState(defaultSearch ?? '');
    const { can } = usePermission();

    const hasActiveFilters = useMemo(() => {
        return (
            !!search ||
            (status !== 'all' && !!status) ||
            !!filters?.category ||
            !!filters?.featured
        );
    }, [search, status, filters]);

    return (
        <>
            <div className="transition-content px-(--margin-x) pt-4">
                <div className="flex items-center justify-between space-x-4">
                    <div className="min-w-0">
                        <h2 className="truncate text-xl font-medium tracking-wide text-gray-800">
                            Products
                        </h2>
                    </div>
                </div>
            </div>

            <div className="transition-content px-(--margin-x) pt-4">
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 2xl:gap-4">
                    {STATUS_CARDS.map((card) => {
                        const isActive = status === card.value;

                        return (
                            <button
                                key={card.value}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                    onStatusChange(
                                        isActive ? 'all' : card.value,
                                    )
                                }
                                className={clsx(
                                    'rounded-lg p-3 text-left transition-colors 2xl:p-4',
                                    isActive
                                        ? 'bg-primary-500 ring-2 ring-primary-500 ring-offset-2'
                                        : 'bg-[#E5E5E5] hover:bg-gray-300',
                                )}
                            >
                                <div className="flex justify-between space-x-1">
                                    <p
                                        className={clsx(
                                            'text-xl font-semibold',
                                            isActive
                                                ? 'text-white'
                                                : 'text-gray-800',
                                        )}
                                    >
                                        {stats[card.value].toLocaleString(
                                            'en-US',
                                        )}
                                    </p>
                                    <card.Icon
                                        className={clsx(
                                            'size-5',
                                            isActive
                                                ? 'text-white'
                                                : card.iconClassName,
                                        )}
                                    />
                                </div>
                                <p
                                    className={clsx(
                                        'mt-1 text-xs-plus',
                                        isActive && 'text-white',
                                    )}
                                >
                                    {card.label}
                                </p>
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="table-toolbar">
                <div className="custom-scrollbar transition-content flex flex-col gap-4 overflow-x-auto px-(--margin-x) pt-5 pb-1 sm:flex-row sm:items-center sm:justify-end">
                    {can('product.create') && (
                        <Button
                            component={Link}
                            href="/admin/products/create"
                            color="primary"
                            className="h-8 shrink-0 space-x-1.5 rounded-md px-3 text-xs"
                        >
                            <PlusIcon className="size-5" />
                            <span>New Product</span>
                        </Button>
                    )}
                </div>
            </div>

            <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                <Card className="relative flex grow flex-col">
                    <div className="products-table-wrapper table-wrapper min-w-full grow overflow-x-auto">
                        <Table
                            hoverable
                            className="products-table w-full text-left rtl:text-right"
                        >
                            <THead>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <Fragment key={headerGroup.id}>
                                        <Tr
                                            key={`${headerGroup.id}-filter`}
                                            className="border-b-0 bg-white dark:bg-gray-800"
                                        >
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
                                                                    input: 'h-8 text-xs ring-primary-500/50 focus:ring-2 border-gray-300',
                                                                }}
                                                                placeholder="Search..."
                                                            />
                                                        )}

                                                        {header.column.id ===
                                                            'status' && (
                                                            <Select
                                                                value={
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
                                                                        value: 'featured:1',
                                                                        label: 'Featured',
                                                                    },
                                                                    {
                                                                        value: 'featured:0',
                                                                        label: 'Not featured',
                                                                    },
                                                                ]}
                                                                classNames={{
                                                                    select: 'h-8 text-xs py-1 px-2 border-gray-300 focus:ring-2 ring-primary-500/50',
                                                                }}
                                                            />
                                                        )}

                                                        {header.column.id ===
                                                            'category' && (
                                                            <Select
                                                                value={
                                                                    filters?.category ??
                                                                    ''
                                                                }
                                                                onChange={(e) =>
                                                                    onCategoryChange(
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
                                                                    ...categories.map(
                                                                        (
                                                                            c,
                                                                        ) => ({
                                                                            value: c.id,
                                                                            label: c.name,
                                                                        }),
                                                                    ),
                                                                ]}
                                                                classNames={{
                                                                    select: 'h-8 text-xs py-1 px-2 border-gray-300 focus:ring-2 ring-primary-500/50',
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
                                                                        href="/admin/products"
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
                                        <Tr key={headerGroup.id}>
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
                                                            className="pt-4 pb-3 first:ltr:rounded-tl-lg last:ltr:rounded-tr-lg first:rtl:rounded-tr-lg last:rtl:rounded-tl-lg"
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
                                                className="relative pt-4 pb-4"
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

export function SelectedRowsActions({ table }: { table: TableType<Product> }) {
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
                            {can('product.delete') && (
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
