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

/** A scope group from the company profile: a service area or a supply range. */
export interface AboutUsScopeGroup {
    id: string;
    code: string;
    title: string;
    items: string[];
    Icon: LucideIcon;
}

/** One side of "What we cover": engineering services or equipment supply. */
export interface AboutUsScope {
    id: 'services' | 'supply';
    label: string;
    summary: string;
    image: AboutUsImage;
    cta: AboutUsLink;
    groups: AboutUsScopeGroup[];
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
    scopes: AboutUsScope[];
    steps: AboutUsStep[];
}
