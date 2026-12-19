export type TestimonialStatus = 'active' | 'inactive';

export interface Testimonial {
    id: number;
    name: string;
    designation: string | null;
    company: string | null;
    photo: string | null;
    message: string;
    rating: number | null;
    sort_order: number;
    status: TestimonialStatus | null;
    is_archive: boolean;
    created_by: number | null;
    updated_by: number | null;
    created_at: string;
    updated_at: string;
}

export interface TestimonialPaginated {
    data: Testimonial[];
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

export interface TestimonialFormData {
    name: string;
    designation: string;
    company: string;
    photo: File | null;
    message: string;
    rating: string;
    sort_order: string;
    status: TestimonialStatus;
    is_archive: boolean;
}

export interface TestimonialFilters {
    search?: string;
    status?: TestimonialStatus | 'all';
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
}
