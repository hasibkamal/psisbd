import { CheckIcon } from '@heroicons/react/20/solid';
import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { CellContext, ColumnDef } from '@tanstack/react-table';
import { useState } from 'react';

import {
    Avatar,
    Badge,
    Button,
    ConfirmModal,
    Highlight,
    Swap,
    SwapOff,
    SwapOn,
} from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { ensureString } from '@/Core/Admin/utils/misc';

import type { ProductCategory } from '../../types/categories/category';

function NameCell({
    row,
    getValue,
    column,
    table,
}: CellContext<ProductCategory, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const columnQuery = ensureString(column.getFilterValue());

    return (
        <div className="flex items-center space-x-3 ltr:-ml-1 rtl:-mr-1">
            <Swap
                effect="flip"
                disabled={!row.getCanSelect()}
                onChange={(val) => row.toggleSelected(val === 'on')}
                value={row.getIsSelected() ? 'on' : 'off'}
            >
                <SwapOn className="flex size-10 items-center justify-center p-1">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-primary-500">
                        <CheckIcon className="size-5 text-white" />
                    </div>
                </SwapOn>
                <SwapOff>
                    <Avatar
                        size={12}
                        classNames={{
                            root: 'rounded-lg border border-gray-200 transition-colors group-hover/tr:border-gray-400',
                            display: 'rounded-[inherit] text-sm font-semibold',
                        }}
                        src={
                            row.original.image
                                ? `/storage/${row.original.image}`
                                : null
                        }
                        initialColor="neutral"
                        name={row.original.name ?? ''}
                    />
                </SwapOff>
            </Swap>

            <Link
                href={`/admin/product-categories/${row.original.id}`}
                className="font-medium text-gray-800 hover:text-primary-600 hover:underline"
            >
                <Highlight query={[globalQuery, columnQuery]}>
                    {(getValue() as string | null) ?? '-'}
                </Highlight>
            </Link>
        </div>
    );
}

function StatusCell({ getValue }: CellContext<ProductCategory, unknown>) {
    const status = getValue() as string | null;
    const isActive = status === 'active';

    return (
        <Badge color={isActive ? 'success' : 'neutral'} variant="outlined">
            {isActive ? 'Active' : 'Inactive'}
        </Badge>
    );
}

function SortOrderCell({ getValue }: CellContext<ProductCategory, unknown>) {
    return <span>{getValue() as number}</span>;
}

function ActionsCell({ row, table }: CellContext<ProductCategory, unknown>) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const { can } = usePermission();
    const category = row.original;

    const handleDelete = () => {
        setConfirmDeleteLoading(true);
        table.options.meta?.deleteRow?.(row, {
            onFinish: () => {
                setConfirmDeleteLoading(false);
                setDeleteModalOpen(false);
            },
        });
    };

    return (
        <>
            <div className="flex justify-end gap-1">
                {can('product.category.view') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/product-categories/${category.id}`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="View"
                    >
                        <EyeIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('product.category.edit') && (
                    <Button
                        isIcon
                        onClick={() => table.options.meta?.editRow?.(row)}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="Edit"
                    >
                        <PencilIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('product.category.delete') && (
                    <Button
                        isIcon
                        color="error"
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="Delete"
                        onClick={() => setDeleteModalOpen(true)}
                    >
                        <TrashIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
            </div>

            <ConfirmModal
                show={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onOk={handleDelete}
                confirmLoading={confirmDeleteLoading}
                messages={{
                    pending: {
                        title: 'Delete Category',
                        description: `Are you sure you want to delete ${category.name}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

export const columns: ColumnDef<ProductCategory>[] = [
    {
        id: 'name',
        accessorKey: 'name',
        header: 'Name',
        cell: NameCell,
    },
    {
        id: 'status',
        accessorKey: 'status',
        header: 'Status',
        cell: StatusCell,
    },
    {
        id: 'sort_order',
        accessorKey: 'sort_order',
        header: 'Sort',
        cell: SortOrderCell,
    },
    {
        id: 'actions',
        header: () => <div className="text-right">Action</div>,
        cell: ActionsCell,
    },
];
