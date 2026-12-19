export interface StatusOption {
    value: string;
    label: string;
}

export type ProductCategoryCreateStepKey = 'general' | 'seo';

/** Payload shape for the 2-step Create Category wizard (POST /admin/product-categories). */
export interface ProductCategoryCreateFormData {
    // Step 1: General Information
    name: string;
    image: File | null;
    description: string;
    is_featured: boolean;
    status: string;
    sort_order: string;

    // Step 2: SEO Information
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: File | null;
}

export interface ProductCategoryCreateStep {
    key: ProductCategoryCreateStepKey;
    label: string;
    description: string;
}

export type ProductCategoryEditStepKey = 'general' | 'seo';

/** Payload shape for the 2-step Edit Category wizard (PUT /admin/product-categories/:id). Mirrors ProductCategoryCreateFormData's step layout. */
export interface ProductCategoryEditFormData {
    // Step 1: General Information
    name: string;
    image: File | null;
    description: string;
    is_featured: boolean;
    status: string;
    sort_order: string;

    // Step 2: SEO Information
    seo_meta_title: string;
    seo_meta_keywords: string;
    seo_meta_description: string;
    seo_og_title: string;
    seo_og_description: string;
    seo_og_image: File | null;
}

export interface ProductCategoryEditStep {
    key: ProductCategoryEditStepKey;
    label: string;
    description: string;
}