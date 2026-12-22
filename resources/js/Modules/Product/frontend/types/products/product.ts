/**
 * Product module types and interfaces for Frontend
 */

export interface ProductCategory {
    id: number;
    name: string;
    slug: string;
    /** Published products in the category; only on the listing page. */
    products_count?: number;
}

export interface Product {
    id: number;
    category_id: number | null;
    name: string;
    slug: string;
    description: string | null;
    seo_meta_description?: string | null;
    is_featured: boolean;
    status: string;
    /** Rich text HTML. */
    specifications?: unknown;
    /** Resolved public URL of the product's single image. */
    image_url: string | null;
    /** Only present when the route eager-loads the relation. */
    category?: ProductCategory | null;
    created_at: string;
    updated_at: string;
}

export interface ProductPaginated {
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
}

export interface ProductFilters {
    search?: string | null;
    category?: string | null;
    sort_by?: string;
    sort_direction?: 'asc' | 'desc';
}
