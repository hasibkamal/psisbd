export type CatalogStatus = 'draft' | 'submitted' | 'published' | 'inactive';

/** Counts for one catalog type (products, consultations or services), excluding archived rows. */
export type CatalogStatBlock = Record<CatalogStatus, number> & {
    total: number;
    featured: number;
};

export interface CategoryStatBlock {
    categories: number;
}

export interface RecentCatalogItem {
    id: number;
    name: string;
    image: string | null;
    status: CatalogStatus | null;
    is_featured: boolean;
    created_at: string | null;
}

export interface RecentProduct extends RecentCatalogItem {
    category: string | null;
}

export interface CoreDashboardData {
    products: CatalogStatBlock;
    consultations: CatalogStatBlock;
    services: CatalogStatBlock;
    catalog: CategoryStatBlock;
    recent_products: RecentProduct[];
    recent_consultations: RecentCatalogItem[];
    recent_services: RecentCatalogItem[];
}
