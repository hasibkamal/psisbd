export interface HomeSlider {
    id: number;
    title: string;
    description: string | null;
    image: string;
    is_active: boolean;
    sort_order: number;
    created_at: string;
    updated_at: string;
}

export interface HomeProduct {
    id: number;
    title: string;
    slug: string;
    image?: string;
}
