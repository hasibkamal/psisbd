export type SliderStatus = 'active' | 'inactive';

export interface Slider {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_active: boolean;
    sort_order: number;
    seo_meta_title: string | null;
    seo_meta_keywords: string | null;
    seo_meta_description: string | null;
    seo_canonical_url: string | null;
    seo_og_title: string | null;
    seo_og_description: string | null;
    seo_og_image: string | null;
    status: SliderStatus | null;
    is_archive: boolean;
    created_by: number | null;
    updated_by: number | null;
    deleted_by: number | null;
    created_at: string;
    updated_at: string;
}

export interface SliderPaginated {
    data: Slider[];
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

export interface SliderFormData {
    title: string;
    description: string;
    image: File | null;
    sort_order: string;
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_canonical_url: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: string;
    status: SliderStatus;
    is_archive: boolean;
}

export interface CreateSliderInput {
    title: string;
    description?: string | null;
    image?: File | null;
    is_active?: boolean;
    sort_order?: number;
    seo_meta_title?: string | null;
    seo_meta_keywords?: string | null;
    seo_meta_description?: string | null;
    seo_canonical_url?: string | null;
    seo_og_title?: string | null;
    seo_og_description?: string | null;
    seo_og_image?: string | null;
    status?: SliderStatus;
    is_archive?: boolean;
}

export interface UpdateSliderInput extends CreateSliderInput {
    id: number;
}

export interface SliderFilters {
    search?: string;
    status?: SliderStatus | 'all';
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
}
