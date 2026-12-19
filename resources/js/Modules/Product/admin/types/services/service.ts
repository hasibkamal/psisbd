export type ServiceStatus = 'draft' | 'submitted' | 'published' | 'inactive';

export type Service = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    image: string | null;
    image_url: string | null;
    sort_order: number | null;
    is_featured: boolean;
    is_archive: boolean;
    status: ServiceStatus;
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

export type ServicePaginated = {
    data: Service[];
    current_page: number;
    from: number | null;
    last_page: number;
    per_page: number;
    to: number | null;
    total: number;
};

export type ServiceStats = Record<ServiceStatus, number>;

export type ServiceFilters = {
    search?: string;
    status?: ServiceStatus | 'all';
    featured?: '1' | '0';
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
};

export type ServiceFormInput = {
    name: string;
    description: string;
    image: File | null;
    sort_order: string;
    is_featured: boolean;
    status: ServiceStatus;
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: File | null;
};
