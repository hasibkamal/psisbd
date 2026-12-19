import {
    Menu,
    MenuButton,
    MenuItem,
    MenuItems,
    Transition,
} from '@headlessui/react';
import { EllipsisHorizontalIcon } from '@heroicons/react/20/solid';
import {
    EnvelopeIcon,
    EyeIcon,
    PencilIcon,
    PhoneIcon,
    TrashIcon,
    UserIcon,
} from '@heroicons/react/24/outline';
import { Link } from '@inertiajs/react';
import type { Row, SortDirection, Table } from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import clsx from 'clsx';
import { useCallback, useState } from 'react';

import {
    Avatar,
    Badge,
    Button,
    Card,
    ConfirmModal,
    TBody,
    Table as AdminTable,
    TableSortIcon,
    Th,
    THead,
    Td,
    Tr,
} from '@/Core/Admin/components';
import type { ConfirmMessages } from '@/Core/Admin/components';
import { usePermission } from '@/Core/Admin/composables/usePermission';
import { getUserAgentBrowser } from '@/Core/Admin/utils/get-user-agent-browser';

import type {
    UserProfile,
    UserProfileFilters,
} from '../../types/users/user-profile';

const STATUS_BADGE_COLOR: Record<
    string,
    'success' | 'warning' | 'error' | 'neutral'
> = {
    active: 'success',
    inactive: 'neutral',
    suspended: 'error',
};

const isSafari = getUserAgentBrowser() === 'Safari';

const SORTABLE_COLUMNS = new Set(['name', 'phone', 'email', 'last_login_at']);

interface ListViewProps {
    table: Table<UserProfile>;
    rows: Row<UserProfile>[];
    filters?: UserProfileFilters;
    onToggleSort: (columnId: string) => void;
}

export function ListView({
    table,
    rows,
    filters,
    onToggleSort,
}: ListViewProps) {
    return (
        <div className="users-table-wrapper table-wrapper min-w-full grow overflow-x-auto">
            <AdminTable
                hoverable
                className="users-table w-full text-left rtl:text-right"
            >
                <THead>
                    {table.getHeaderGroups().map((headerGroup) => (
                        <Tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                const sortable = SORTABLE_COLUMNS.has(
                                    header.column.id,
                                );
                                const sorted: SortDirection | false =
                                    filters?.sort_by === header.column.id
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
                                                        header.column.id,
                                                    )
                                                }
                                            >
                                                <span className="flex-1">
                                                    {header.isPlaceholder
                                                        ? null
                                                        : flexRender(
                                                              header.column
                                                                  .columnDef
                                                                  .header,
                                                              header.getContext(),
                                                          )}
                                                </span>
                                                <TableSortIcon
                                                    sorted={sorted}
                                                />
                                            </div>
                                        ) : header.isPlaceholder ? null : (
                                            flexRender(
                                                header.column.columnDef.header,
                                                header.getContext(),
                                            )
                                        )}
                                    </Th>
                                );
                            })}
                        </Tr>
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
                                <Td key={cell.id} className="relative">
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext(),
                                    )}
                                </Td>
                            ))}
                        </Tr>
                    ))}
                </TBody>
            </AdminTable>
        </div>
    );
}

export function GridView({
    table,
    rows,
}: {
    table: Table<UserProfile>;
    rows: Row<UserProfile>[];
}) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {rows.map((row) => (
                <GridItem key={row.id} row={row} table={table} />
            ))}
        </div>
    );
}

function GridItem({
    row,
    table,
}: {
    row: Row<UserProfile>;
    table: Table<UserProfile>;
}) {
    const status = row.original.status;
    const color = status
        ? (STATUS_BADGE_COLOR[status] ?? 'neutral')
        : 'neutral';
    const canSelect = row.getCanSelect();

    return (
        <Card
            className={clsx(
                'px-3 py-2.5 text-center',
                row.getIsSelected() && 'ring-3 ring-primary-500/50',
            )}
        >
            <div className="flex w-full items-center justify-end pb-5">
                <Badge color={color} variant="outlined">
                    {status ?? 'Unknown'}
                </Badge>
            </div>

            <Avatar
                onClick={canSelect ? () => row.toggleSelected() : undefined}
                size={18}
                classNames={{
                    root: canSelect ? 'cursor-pointer' : 'cursor-not-allowed',
                    display: 'text-xl',
                }}
                component="button"
                src={row.original.photo}
                name={row.original.name ?? ''}
                initialColor="auto"
            />

            <h3 className="mt-2 text-base font-medium text-gray-800">
                <Link
                    href={`/admin/users/${row.original.id}`}
                    className="hover:text-primary-600 hover:underline"
                >
                    {row.original.name}
                </Link>
            </h3>
            <div className="mx-auto mt-4 inline-grid grid-cols-1 gap-3">
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600">
                        <PhoneIcon className="size-3.5" />
                    </div>
                    <p className="truncate">{row.original.phone ?? '-'}</p>
                </div>
                <div className="flex min-w-0 items-center gap-2">
                    <div className="flex size-6 items-center justify-center rounded-lg bg-primary-600/10 text-primary-600">
                        <EnvelopeIcon className="size-3.5" />
                    </div>
                    <p className="truncate">{row.original.email ?? '-'}</p>
                </div>
                <GridItemActions row={row} table={table} />
            </div>
        </Card>
    );
}

const confirmMessages: ConfirmMessages = {
    pending: {
        description:
            'Are you sure you want to delete this user? Once deleted, it cannot be restored.',
    },
    success: { title: 'User Deleted' },
};

function GridItemActions({
    row,
    table,
}: {
    row: Row<UserProfile>;
    table: Table<UserProfile>;
}) {
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [confirmDeleteLoading, setConfirmDeleteLoading] = useState(false);
    const { can } = usePermission();

    const closeModal = () => setDeleteModalOpen(false);
    const openModal = () => setDeleteModalOpen(true);

    const handleDeleteRow = useCallback(() => {
        setConfirmDeleteLoading(true);
        table.options.meta?.deleteRow?.(row);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [row]);

    return (
        <>
            <div className="flex justify-center gap-1 py-2">
                {can('user.view') && (
                    <Link href={`/admin/users/${row.original.id}`}>
                        <Button className="h-7 space-x-1.5 rounded-full bg-[#E5E5E5] px-3 text-xs hover:bg-[#D3D3D3]">
                            <UserIcon className="size-4" />
                            <span>Profile</span>
                        </Button>
                    </Link>
                )}
                <Menu as="div" className="relative inline-block text-left">
                    <MenuButton
                        as={Button}
                        isIcon
                        className="size-7 rounded-full"
                    >
                        <EllipsisHorizontalIcon className="size-4" />
                    </MenuButton>
                    <Transition
                        as={MenuItems}
                        enter="transition ease-out"
                        enterFrom="opacity-0 translate-y-2"
                        enterTo="opacity-100 translate-y-0"
                        leave="transition ease-in"
                        leaveFrom="opacity-100 translate-y-0"
                        leaveTo="opacity-0 translate-y-2"
                        className="absolute z-100 mt-1.5 min-w-[10rem] rounded-lg border border-gray-300 bg-white py-1 shadow-lg shadow-gray-200/50 outline-hidden focus-visible:outline-hidden"
                    >
                        {can('user.view') && (
                            <MenuItem>
                                {({ focus }) => (
                                    <Link
                                        href={`/admin/users/${row.original.id}`}
                                        className={clsx(
                                            'flex h-9 w-full items-center gap-3 px-3 tracking-wide outline-hidden transition-colors',
                                            focus &&
                                                'bg-gray-100 text-gray-800',
                                        )}
                                    >
                                        <EyeIcon className="size-4.5 stroke-1" />
                                        <span>View</span>
                                    </Link>
                                )}
                            </MenuItem>
                        )}
                        {can('user.edit') && (
                            <MenuItem>
                                {({ focus }) => (
                                    <Link
                                        href={`/admin/users/${row.original.id}/edit`}
                                        className={clsx(
                                            'flex h-9 w-full items-center gap-3 px-3 tracking-wide outline-hidden transition-colors',
                                            focus &&
                                                'bg-gray-100 text-gray-800',
                                        )}
                                    >
                                        <PencilIcon className="size-4.5 stroke-1" />
                                        <span>Edit</span>
                                    </Link>
                                )}
                            </MenuItem>
                        )}
                        {can('user.delete') && (
                            <MenuItem>
                                {({ focus }) => (
                                    <button
                                        onClick={openModal}
                                        className={clsx(
                                            'flex h-9 w-full items-center gap-3 px-3 tracking-wide text-error outline-hidden transition-colors',
                                            focus && 'bg-error/10',
                                        )}
                                    >
                                        <TrashIcon className="size-4.5 stroke-1" />
                                        <span>Delete</span>
                                    </button>
                                )}
                            </MenuItem>
                        )}
                    </Transition>
                </Menu>
            </div>

            <ConfirmModal
                show={deleteModalOpen}
                onClose={closeModal}
                messages={confirmMessages}
                onOk={handleDeleteRow}
                confirmLoading={confirmDeleteLoading}
                state="pending"
            />
        </>
    );
}
