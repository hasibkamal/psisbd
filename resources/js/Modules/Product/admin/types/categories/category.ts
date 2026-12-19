export interface ProductCategory {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    description: string | null;
    is_featured: boolean;
    sort_order: number;
    status: string | null;
    seo_meta_title: string | null;
    seo_meta_keywords: string | null;
    seo_meta_description: string | null;
    seo_og_title: string | null;
    seo_og_description: string | null;
    seo_og_image: string | null;
    products_count?: number;
    created_at: string;
    updated_at: string;
}

export interface ProductCategoryPaginated {
    data: ProductCategory[];
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{ url: string | null; label: string; active: boolean }>;
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

export interface ProductCategoryFilters {
    search?: string;
    active?: string;
    featured?: string;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
}

export interface CreateProductCategoryInput {
    name: string;
    slug?: string | null;
    image?: string | null;
    description?: string | null;
    is_active?: boolean;
    is_featured?: boolean;
    sort_order?: number;
    seo_meta_title?: string | null;
    seo_meta_keywords?: string | null;
    seo_meta_description?: string | null;
    seo_canonical_url?: string | null;
    seo_og_title?: string | null;
    seo_og_description?: string | null;
    seo_og_image?: string | null;
}

export interface UpdateProductCategoryInput extends CreateProductCategoryInput {
    id: number;
}