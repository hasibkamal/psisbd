import { EyeIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { CellContext, ColumnDef } from '@tanstack/react-table';
import { useState } from 'react';

import {
    Badge,
    Button,
    ConfirmModal,
    Highlight,
} from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { ensureString } from '@/Core/Admin/utils/misc';

import type { Slider, SliderStatus } from '../../types/sliders/slider';

const STATUS_BADGE_COLOR: Record<SliderStatus, 'success' | 'neutral'> = {
    active: 'success',
    inactive: 'neutral',
};

function NameCell({
    row,
    getValue,
    column,
    table,
}: CellContext<Slider, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const columnQuery = ensureString(column.getFilterValue());

    return (
        <Link
            href={`/admin/cms/sliders/${row.original.id}`}
            className="font-medium text-gray-800 hover:text-primary-600 hover:underline"
        >
            <Highlight query={[globalQuery, columnQuery]}>
                {(getValue() as string | null) ?? '-'}
            </Highlight>
        </Link>
    );
}

function SortOrderCell({ getValue }: CellContext<Slider, unknown>) {
    return <span>{getValue() as number}</span>;
}

function ActiveCell({ getValue }: CellContext<Slider, unknown>) {
    const isActive = getValue() as boolean;

    return (
        <Badge color={isActive ? 'success' : 'neutral'} variant="outlined">
            {isActive ? 'Yes' : 'No'}
        </Badge>
    );
}

function StatusCell({ getValue }: CellContext<Slider, unknown>) {
    const status = getValue() as SliderStatus | null;

    if (!status) {
        return <span className="text-gray-400">-</span>;
    }

    const color = STATUS_BADGE_COLOR[status] ?? 'neutral';

    return (
        <Badge color={color} variant="outlined">
            {status}
        </Badge>
    );
}

function ActionsCell({ row, table }: CellContext<Slider, unknown>) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const { can } = usePermission();
    const slider = row.original;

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
                {can('cms.slider.view') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/cms/sliders/${slider.id}`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="View"
                    >
                        <EyeIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('cms.slider.edit') && (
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
                {can('cms.slider.delete') && (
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
                        title: 'Delete Slider',
                        description: `Are you sure you want to delete ${slider.title}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

export const columns: ColumnDef<Slider>[] = [
    {
        id: 'name',
        accessorKey: 'title',
        header: 'Name',
        cell: NameCell,
    },
    {
        id: 'sort_order',
        accessorKey: 'sort_order',
        header: 'Sort Order',
        cell: SortOrderCell,
    },
    {
        id: 'is_active',
        accessorKey: 'is_active',
        header: 'Active',
        cell: ActiveCell,
    },
    {
        id: 'status',
        accessorKey: 'status',
        header: 'Status',
        cell: StatusCell,
    },
    {
        id: 'actions',
        header: () => <div className="text-right">Action</div>,
        cell: ActionsCell,
    },
];
