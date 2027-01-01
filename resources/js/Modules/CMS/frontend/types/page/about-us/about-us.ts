import type { LucideIcon } from 'lucide-react';

/** Subset of the page and shared props the About page reads. */
export interface AboutUsSharedProps {
    [key: string]: unknown;
    configuration?: {
        configuration?: {
            name?: string | null;
            description?: string | null;
            phone?: string | null;
            email?: string | null;
            address?: string | null;
        };
    };
    /** Live figures from `PageController::about()`. */
    catalogueCounts?: {
        services: number;
        consultations: number;
        categories: number;
        products: number;
    };
    /** "What we do" tabs from `PageController::about()`: up to 7 items each. */
    scopeServices?: AboutUsScopeItemData[];
    scopeConsultations?: AboutUsScopeItemData[];
    scopeCategories?: AboutUsScopeItemData[];
}

/** One card of a "What we do" tab, as `PageController::mapScopeItem()` sends it. */
export interface AboutUsScopeItemData {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    summary: string;
}

export interface AboutUsImage {
    src: string;
    alt: string;
}

export interface AboutUsLink {
    label: string;
    href: string;
    external?: boolean;
}

/** One row of the "Company at a glance" sheet: plain text, one link, or a set of links. */
export interface AboutUsFact {
    label: string;
    value?: string;
    href?: string;
    external?: boolean;
    links?: AboutUsLink[];
}

/** A "What we do" card, with the page it opens. */
export interface AboutUsScopeItem extends AboutUsScopeItemData {
    href: string;
}

/** One "What we do" tab: services, consultations or equipment, with its live total. */
export interface AboutUsScope {
    id: 'services' | 'consultations' | 'equipment';
    label: string;
    /** How many there are in total, not just the cards shown. */
    total: number;
    /** Noun for the "See all" tile, e.g. "services". */
    noun: string;
    href: string;
    /** Link label on each card, e.g. "View service". */
    cta: string;
    /** Fit whole images on white (product cutouts) instead of filling the frame with photos. */
    containImages: boolean;
    /** Shown on a card whose item has no image. */
    Icon: LucideIcon;
    items: AboutUsScopeItem[];
}

/** A stage of an engagement and the part of the business that handles it. */
export interface AboutUsStep {
    id: string;
    title: string;
    description: string;
    Icon: LucideIcon;
    offer: AboutUsLink;
}

export interface AboutUs {
    siteName: string;
    summary: string;
    story: string[];
    images: {
        hero: AboutUsImage;
        heroInset: AboutUsImage;
        story: AboutUsImage;
    };
    facts: AboutUsFact[];
    /** Sentence under the "What we do" heading, built from the live totals. */
    scopeSummary: string;
    /** Tabs that have at least one item. */
    scopes: AboutUsScope[];
    steps: AboutUsStep[];
}
