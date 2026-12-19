import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import type {
    Row,
    SortDirection,
    Table as TableType,
} from '@tanstack/react-table';
import { flexRender } from '@tanstack/react-table';
import type { ReactNode } from 'react';
import { useState } from 'react';

import {
    Card,
    Input,
    TBody,
    Table,
    TableSortIcon,
    Td,
    Th,
    THead,
    Tr,
} from '@/Core/Admin/components';

import type {
    ErrorLog,
    ErrorLogFilters,
} from '../../types/error-logs/error-log';

const SORTABLE_COLUMNS = new Set(['message', 'created_at']);

interface ErrorLogTableProps {
    table: TableType<ErrorLog>;
    rows: Row<ErrorLog>[];
    filters?: ErrorLogFilters;
    onToggleSort: (columnId: string) => void;
    onSearch: (value: string) => void;
    defaultSearch?: string;
    children?: ReactNode;
}

export function ErrorLogTable({
    table,
    rows,
    filters,
    onToggleSort,
    onSearch,
    defaultSearch,
    children,
}: ErrorLogTableProps) {
    const [search, setSearch] = useState(defaultSearch ?? '');

    return (
        <>
            <div className="table-toolbar">
                <div className="transition-content flex items-center justify-between space-x-4 px-(--margin-x) pt-4">
                    <div className="min-w-0">
                        <h2 className="truncate text-xl font-medium tracking-wide text-gray-800">
                            Error Logs
                        </h2>
                    </div>
                </div>

                <div className="custom-scrollbar transition-content flex flex-col gap-4 overflow-x-auto px-(--margin-x) pt-4 pb-1 sm:flex-row sm:items-center sm:justify-between">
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
                        placeholder="Search message..."
                    />
                </div>
            </div>

            <div className="transition-content flex grow flex-col px-(--margin-x) pt-3">
                <Card className="relative flex grow flex-col">
                    <div className="table-wrapper min-w-full grow overflow-x-auto">
                        <Table
                            hoverable
                            className="w-full text-left rtl:text-right"
                        >
                            <THead>
                                {table.getHeaderGroups().map((headerGroup) => (
                                    <Tr key={headerGroup.id}>
                                        {headerGroup.headers.map((header) => {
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
                                                    {SORTABLE_COLUMNS.has(
                                                        header.column.id,
                                                    ) ? (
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
                                                                {flexRender(
                                                                    header
                                                                        .column
                                                                        .columnDef
                                                                        .header,
                                                                    header.getContext(),
                                                                )}
                                                            </span>
                                                            <TableSortIcon
                                                                sorted={sorted}
                                                            />
                                                        </div>
                                                    ) : (
                                                        flexRender(
                                                            header.column
                                                                .columnDef
                                                                .header,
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
                                        className="relative border-y border-transparent border-b-gray-200 align-top"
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
