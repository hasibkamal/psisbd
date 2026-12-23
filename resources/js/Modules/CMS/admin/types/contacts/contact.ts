export type ContactStatus = 'new' | 'read';

export type ContactTopic = 'products' | 'services' | 'consultations' | 'other';

export interface Contact {
    id: number;
    topic: ContactTopic | null;
    topic_label: string | null;
    name: string;
    company: string | null;
    email: string;
    phone: string | null;
    message: string;
    ip_address: string | null;
    user_agent: string | null;
    status: ContactStatus | null;
    read_at: string | null;
    is_archive: boolean;
    created_at: string;
    updated_at: string;
}

export interface ContactPaginated {
    data: Contact[];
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

export interface ContactFilters {
    search?: string;
    status?: ContactStatus | null;
    topic?: ContactTopic | null;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
}
