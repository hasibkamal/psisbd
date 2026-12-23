import {
    EnvelopeIcon,
    EnvelopeOpenIcon,
    EyeIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { CellContext, ColumnDef } from '@tanstack/react-table';
import clsx from 'clsx';
import { useState } from 'react';

import {
    Badge,
    Button,
    ConfirmModal,
    Highlight,
} from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { ensureString } from '@/Core/Admin/utils/misc';

import type { Contact, ContactStatus } from '../../types/contacts/contact';

const STATUS_BADGE_COLOR: Record<ContactStatus, 'primary' | 'neutral'> = {
    new: 'primary',
    read: 'neutral',
};

export function formatContactDate(value: string | null | undefined): string {
    if (!value) {
        return '—';
    }

    const date = new Date(value);

    return isNaN(date.getTime())
        ? '—'
        : date.toLocaleString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
          });
}

function NameCell({ row, column, table }: CellContext<Contact, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const columnQuery = ensureString(column.getFilterValue());
    const contact = row.original;
    const isNew = contact.status === 'new';

    return (
        <div className="min-w-0">
            <Link
                href={`/admin/cms/contacts/${contact.id}`}
                className={clsx(
                    'text-gray-800 hover:text-primary-600 hover:underline',
                    isNew ? 'font-semibold' : 'font-medium',
                )}
            >
                <Highlight query={[globalQuery, columnQuery]}>
                    {contact.name}
                </Highlight>
            </Link>
            <p className="truncate text-xs text-gray-500">
                <Highlight query={[globalQuery, columnQuery]}>
                    {contact.email}
                </Highlight>
            </p>
        </div>
    );
}

function CompanyCell({ getValue }: CellContext<Contact, unknown>) {
    const company = getValue() as string | null;

    return company ? (
        <span>{company}</span>
    ) : (
        <span className="text-gray-400">-</span>
    );
}

function TopicCell({ row }: CellContext<Contact, unknown>) {
    return <span>{row.original.topic_label ?? '-'}</span>;
}

function MessageCell({ getValue }: CellContext<Contact, unknown>) {
    return (
        <p className="max-w-xs truncate text-gray-600">
            {getValue() as string}
        </p>
    );
}

function StatusCell({ getValue }: CellContext<Contact, unknown>) {
    const status = getValue() as ContactStatus | null;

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

function ReceivedCell({ getValue }: CellContext<Contact, unknown>) {
    return (
        <span className="whitespace-nowrap">
            {formatContactDate(getValue() as string)}
        </span>
    );
}

function ActionsCell({ row, table }: CellContext<Contact, unknown>) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const { can } = usePermission();
    const contact = row.original;
    const isRead = contact.status === 'read';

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
                {can('cms.contact.view') && (
                    <Button
                        isIcon
                        component={Link}
                        href={`/admin/cms/contacts/${contact.id}`}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content="View"
                    >
                        <EyeIcon className="size-4.5 stroke-1" />
                    </Button>
                )}
                {can('cms.contact.edit') && (
                    <Button
                        isIcon
                        onClick={() => table.options.meta?.toggleRead?.(row)}
                        variant="flat"
                        className="size-7 rounded-full"
                        data-tooltip
                        data-tooltip-content={
                            isRead ? 'Mark as unread' : 'Mark as read'
                        }
                    >
                        {isRead ? (
                            <EnvelopeIcon className="size-4.5 stroke-1" />
                        ) : (
                            <EnvelopeOpenIcon className="size-4.5 stroke-1" />
                        )}
                    </Button>
                )}
                {can('cms.contact.delete') && (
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
                        title: 'Delete Contact Message',
                        description: `Are you sure you want to delete the message from ${contact.name}? This action cannot be undone.`,
                    },
                }}
            />
        </>
    );
}

export const columns: ColumnDef<Contact>[] = [
    { id: 'name', accessorKey: 'name', header: 'Name', cell: NameCell },
    {
        id: 'company',
        accessorKey: 'company',
        header: 'Company',
        cell: CompanyCell,
    },
    { id: 'topic', accessorKey: 'topic', header: 'Topic', cell: TopicCell },
    {
        id: 'message',
        accessorKey: 'message',
        header: 'Message',
        cell: MessageCell,
    },
    { id: 'status', accessorKey: 'status', header: 'Status', cell: StatusCell },
    {
        id: 'created_at',
        accessorKey: 'created_at',
        header: 'Received',
        cell: ReceivedCell,
    },
    {
        id: 'actions',
        header: () => <div className="text-right">Action</div>,
        cell: ActionsCell,
    },
];
