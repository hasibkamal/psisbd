import type { Row, RowData } from '@tanstack/react-table';

declare module '@tanstack/react-table' {
    interface TableMeta<TData extends RowData> {
        /** Switch a contact message between read and unread. */
        toggleRead?: (row: Row<TData>) => void;
    }
}
