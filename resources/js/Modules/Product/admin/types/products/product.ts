export type ProductCategory = {
    id: number;
    name: string;
    slug: string;
};

export type Product = {
    id: number;
    category_id: number | null;
    /** Only present when the route eager-loads the relation. */
    category?: ProductCategory | null;
    name: string;
    slug: string;
    description: string | null;
    /** Rich text HTML. */
    specifications: unknown;
    sort_order: number | null;
    is_featured: boolean;
    is_archive: boolean;
    status: string;
    seo_meta_title: string | null;
    seo_meta_keywords: string | null;
    seo_meta_description: string | null;
    seo_canonical_url: string | null;
    seo_og_title: string | null;
    seo_og_description: string | null;
    seo_og_image: string | null;
    /** Stored path under the public disk. */
    image: string | null;
    /** Resolved public URL from Storage::url(image). */
    image_url: string | null;
    created_at: string;
    updated_at: string;
};

export type ProductPaginated = {
    data: Product[];
    current_page: number;
    first_page_url: string;
    from: number | null;
    last_page: number;
    last_page_url: string;
    links: { url: string | null; label: string; active: boolean }[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number | null;
    total: number;
};

export type ProductStatus = 'draft' | 'inactive' | 'submitted' | 'published';

export type ProductStats = {
    draft: number;
    inactive: number;
    submitted: number;
    published: number;
};

export type ProductFilters = {
    search?: string;
    status?: ProductStatus | 'all';
    category?: number | string;
    featured?: '1' | '0';
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
    per_page?: number;
};

export type CreateProductInput = {
    category_id: number | null;
    name: string;
    description: string;
    /** Rich text HTML from the Core Admin RichTextEditor. */
    specifications: string;
    sort_order: string;
    is_featured: boolean;
    status: string;
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_canonical_url: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: File | null;
    image: File | null;
};

export type UpdateProductInput = CreateProductInput & {
    id: number;
};
