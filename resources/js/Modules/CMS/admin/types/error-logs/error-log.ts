export interface ErrorLog {
    id: number;
    message: string;
    context: Record<string, unknown> | null;
    file: string | null;
    line: number | null;
    trace: string | null;
    user_id: number | null;
    user_name: string | null;
    created_at: string | null;
}

export interface ErrorLogPaginated {
    data: ErrorLog[];
    current_page: number;
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
}

export interface ErrorLogFilters {
    search?: string;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
}
