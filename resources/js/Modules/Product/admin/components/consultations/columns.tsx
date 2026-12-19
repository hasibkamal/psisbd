import { CheckIcon } from '@heroicons/react/20/solid';
import {
    EyeIcon,
    GlobeAltIcon,
    PencilIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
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

import type { Consultation } from '../../types/consultations/consultation';

/** Statuses a consultation can be published from. */
const PUBLISHABLE_STATUSES = new Set(['submitted', 'inactive']);

const STATUS_BADGE_COLOR: Record<
    string,
    'success' | 'warning' | 'error' | 'info' | 'neutral'
> = {
    draft: 'neutral',
    submitted: 'info',
    inactive: 'error',
    published: 'success',
    archived: 'neutral',
};

function NameCell({
    row,
    getValue,
    column,
    table,
}: CellContext<Consultation, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const columnQuery = ensureString(column.getFilterValue());

    return (
        <div className="flex min-w-0 items-center space-x-3 ltr:-ml-1 rtl:-mr-1">
            <Swap
                effect="flip"
                disabled={!row.getCanSelect()}
                onChange={(val) => row.toggleSelected(val === 'on')}
                value={row.getIsSelected() ? 'on' : 'off'}
                className="shrink-0"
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
                        src={row.original.image_url}
                        initialColor="neutral"
                        name={row.original.name ?? ''}
                    />
                </SwapOff>
            </Swap>

            <Link
                href={`/admin/consultations/${row.original.id}`}
                className="min-w-0 font-medium text-gray-800 hover:text-primary-600 hover:underline"
            >
                <Highlight query={[globalQuery, columnQuery]}>
                    {(getValue() as string | null) ?? '-'}
                </Highlight>
            </Link>
        </div>
    );
}

function SortOrderCell({ row }: CellContext<Consultation, unknown>) {
    return <span>{row.original.sort_order ?? '-'}</span>;
}

function StatusCell({ getValue }: CellContext<Consultation, unknown>) {
    const status = getValue() as string | null;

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

function ActionsCell({ row, table }: CellContext<Consultation, unknown>) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const [publishModalOpen, setPublishModalOpen] = useState(false);
    const [confirmPublishLoading, setConfirmPublishLoading] = useState(false);
    const { can } = usePermission();
    const consultation = row.original;
    const canPublish =
        can('product.consultation.publish') &&
        PUBLISHABLE_STATUSES.has(consultation.status);

    const handleDelete = () => {
        setConfirmDeleteLoading(true);
        table.options.meta?.deleteRow?.(row, {
            onFinish: () => {
                setConfirmDeleteLoading(false);
                setDeleteModalOpen(false);
            },
        });
    };

    const handlePublish = () => {
        setConfirmPublishLoading(true);
        table.options.meta?.publishRow?.(row, {
            onFinish: () => {
                setConfirmPublishLoading(false);
                setPublishModalOpen(false);
            },
        });
    };

    return (
        <>
            <div className="flex justify-end gap-1">
                {can('product.consultation.view') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/consultations/${consultation.id}`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="View"
                    >
                        <EyeIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('product.consultation.edit') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/consultations/${consultation.id}/edit`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="Edit"
                    >
                        <PencilIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {canPublish && (
                    <Button
                        isIcon
                        color="success"
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="Publish"
                        onClick={() => setPublishModalOpen(true)}
                    >
                        <GlobeAltIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('product.consultation.delete') && (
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
                show={publishModalOpen}
                onClose={() => setPublishModalOpen(false)}
                onOk={handlePublish}
                confirmLoading={confirmPublishLoading}
                confirmLabel="Publish"
                confirmingLabel="Publishing..."
                confirmColor="primary"
                messages={{
                    pending: {
                        title: 'Publish Consultation',
                        description: `Are you sure you want to publish "${consultation.name}"? It will become visible to customers.`,
                    },
                }}
            />

            <ConfirmModal
                show={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onOk={handleDelete}
                confirmLoading={confirmDeleteLoading}
                messages={{
                    pending: {
                        title: 'Delete Consultation',
                        description: `Are you sure you want to delete ${consultation.name}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

export const columns: ColumnDef<Consultation>[] = [
    {
        id: 'name',
        accessorKey: 'name',
        header: 'Name',
        cell: NameCell,
    },
    {
        id: 'sort_order',
        accessorKey: 'sort_order',
        header: 'Sort',
        cell: SortOrderCell,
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
