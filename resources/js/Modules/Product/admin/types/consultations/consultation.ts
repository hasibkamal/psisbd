export type ConsultationStatus =
    | 'draft'
    | 'submitted'
    | 'published'
    | 'inactive';

export type Consultation = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    image_url: string | null;
    sort_order: number | null;
    is_featured: boolean;
    is_archive: boolean;
    status: ConsultationStatus;
    published_at: string | null;
    seo_meta_title: string | null;
    seo_meta_keywords: string | null;
    seo_meta_description: string | null;
    seo_canonical_url: string | null;
    seo_og_title: string | null;
    seo_og_description: string | null;
    seo_og_image: string | null;
    created_at: string;
    updated_at: string;
};

export type ConsultationPaginated = {
    data: Consultation[];
    current_page: number;
    from: number | null;
    last_page: number;
    per_page: number;
    to: number | null;
    total: number;
};

export type ConsultationStats = Record<ConsultationStatus, number>;

export type ConsultationFilters = {
    search?: string;
    status?: ConsultationStatus | 'all';
    featured?: '1' | '0';
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
};

export type ConsultationFormInput = {
    name: string;
    description: string;
    image: File | null;
    sort_order: string;
    is_featured: boolean;
    status: ConsultationStatus;
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: File | null;
};
