import type { CellContext, ColumnDef } from '@tanstack/react-table';

import { Highlight } from '@/Core/Admin/components';
import { ensureString } from '@/Core/Admin/utils/misc';

import type { ErrorLog } from '../../types/error-logs/error-log';

function MessageCell({ row, table }: CellContext<ErrorLog, unknown>) {
    const globalQuery = ensureString(table.getState().globalFilter);
    const errorLog = row.original;

    return (
        <div className="max-w-xl">
            <p className="font-medium whitespace-normal text-gray-800">
                <Highlight query={globalQuery}>{errorLog.message}</Highlight>
            </p>
            {(errorLog.context || errorLog.trace) && (
                <details className="mt-1 text-xs text-gray-600">
                    <summary className="cursor-pointer text-primary-600 select-none">
                        Details
                    </summary>
                    {errorLog.context && (
                        <pre className="mt-2 overflow-x-auto rounded-sm bg-gray-100 p-2 whitespace-pre-wrap">
                            {JSON.stringify(errorLog.context, null, 2)}
                        </pre>
                    )}
                    {errorLog.trace && (
                        <pre className="mt-2 max-h-64 overflow-auto rounded-sm bg-gray-100 p-2">
                            {errorLog.trace}
                        </pre>
                    )}
                </details>
            )}
        </div>
    );
}

function LocationCell({ row }: CellContext<ErrorLog, unknown>) {
    const { file, line } = row.original;

    return file ? (
        <span className="text-xs break-all whitespace-normal">
            {file}
            {line ? `:${line}` : ''}
        </span>
    ) : (
        <span className="text-gray-400">-</span>
    );
}

function TextCell({ getValue }: CellContext<ErrorLog, unknown>) {
    const value = getValue() as string | null;

    return value ? (
        <span>{value}</span>
    ) : (
        <span className="text-gray-400">-</span>
    );
}

function DateCell({ getValue }: CellContext<ErrorLog, unknown>) {
    const value = getValue() as string | null;

    return value ? (
        <span>{new Date(value).toLocaleString()}</span>
    ) : (
        <span className="text-gray-400">-</span>
    );
}

export const columns: ColumnDef<ErrorLog>[] = [
    {
        id: 'message',
        accessorKey: 'message',
        header: 'Message',
        cell: MessageCell,
    },
    {
        id: 'location',
        header: 'Location',
        cell: LocationCell,
    },
    {
        id: 'user_name',
        accessorKey: 'user_name',
        header: 'User',
        cell: TextCell,
    },
    {
        id: 'created_at',
        accessorKey: 'created_at',
        header: 'Logged At',
        cell: DateCell,
    },
];
