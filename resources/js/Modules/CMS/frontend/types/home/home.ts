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
    image?: string | null;
}

/** A category as `HomeController::mapCategory()` sends it, with up to 6 of its published products. */
export interface HomeCategory {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    icon: null;
    products: HomeProduct[];
}

/** A published service as `HomeController::mapOffering()` sends it. */
export interface HomeService {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    summary: string;
    is_featured: boolean;
}

/** A published consultation; same shape as a service (`HomeController::mapOffering()`). */
export type HomeConsultation = HomeService;

/** One entry of the shared `categoryMenu` prop (the `categoryMenu()` helper). */
export interface HomeCategoryMenuItem {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    is_featured: boolean;
}

/** The `configuration` record shared on every page (empty until it is saved in the admin). */
export interface HomeSiteConfiguration {
    name?: string | null;
    description?: string | null;
    email?: string | null;
    phone?: string | null;
    address?: string | null;
}
