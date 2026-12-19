import {
    EyeIcon,
    PencilIcon,
    StarIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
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

import type {
    Testimonial,
    TestimonialStatus,
} from '../../types/testimonials/testimonial';

const STATUS_BADGE_COLOR: Record<TestimonialStatus, 'success' | 'neutral'> = {
    active: 'success',
    inactive: 'neutral',
};

function NameCell({ row, column, table }: CellContext<Testimonial, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const columnQuery = ensureString(column.getFilterValue());
    const testimonial = row.original;

    return (
        <div className="flex items-center gap-3">
            {testimonial.photo ? (
                <img
                    src={testimonial.photo}
                    alt={testimonial.name}
                    className="size-9 shrink-0 rounded-full object-cover"
                />
            ) : (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-sm font-medium text-gray-600">
                    {testimonial.name.charAt(0).toUpperCase()}
                </div>
            )}
            <div className="min-w-0">
                <Link
                    href={`/admin/cms/testimonials/${testimonial.id}`}
                    className="font-medium text-gray-800 hover:text-primary-600 hover:underline"
                >
                    <Highlight query={[globalQuery, columnQuery]}>
                        {testimonial.name}
                    </Highlight>
                </Link>
                {testimonial.designation && (
                    <p className="truncate text-xs text-gray-500">
                        {testimonial.designation}
                    </p>
                )}
            </div>
        </div>
    );
}

function CompanyCell({ getValue }: CellContext<Testimonial, unknown>) {
    const company = getValue() as string | null;

    return company ? (
        <span>{company}</span>
    ) : (
        <span className="text-gray-400">-</span>
    );
}

function RatingCell({ getValue }: CellContext<Testimonial, unknown>) {
    const rating = getValue() as number | null;

    if (!rating) {
        return <span className="text-gray-400">-</span>;
    }

    return (
        <span className="inline-flex items-center gap-1">
            <StarIcon className="size-4 fill-amber-400 stroke-amber-400" />
            {rating}/5
        </span>
    );
}

function SortOrderCell({ getValue }: CellContext<Testimonial, unknown>) {
    return <span>{getValue() as number}</span>;
}

function StatusCell({ getValue }: CellContext<Testimonial, unknown>) {
    const status = getValue() as TestimonialStatus | null;

    if (!status) {
        return <span className="text-gray-400">-</span>;
    }

    return (
        <Badge
            color={STATUS_BADGE_COLOR[status] ?? 'neutral'}
            variant="outlined"
        >
            {status}
        </Badge>
    );
}

function ActionsCell({ row, table }: CellContext<Testimonial, unknown>) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const { can } = usePermission();
    const testimonial = row.original;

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
                {can('cms.testimonial.view') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/cms/testimonials/${testimonial.id}`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="View"
                    >
                        <EyeIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('cms.testimonial.edit') && (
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
                {can('cms.testimonial.delete') && (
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
                        title: 'Delete Testimonial',
                        description: `Are you sure you want to delete the testimonial from ${testimonial.name}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

export const columns: ColumnDef<Testimonial>[] = [
    { id: 'name', accessorKey: 'name', header: 'Name', cell: NameCell },
    {
        id: 'company',
        accessorKey: 'company',
        header: 'Company',
        cell: CompanyCell,
    },
    { id: 'rating', accessorKey: 'rating', header: 'Rating', cell: RatingCell },
    {
        id: 'sort_order',
        accessorKey: 'sort_order',
        header: 'Sort Order',
        cell: SortOrderCell,
    },
    { id: 'status', accessorKey: 'status', header: 'Status', cell: StatusCell },
    {
        id: 'actions',
        header: () => <div className="text-right">Action</div>,
        cell: ActionsCell,
    },
];
