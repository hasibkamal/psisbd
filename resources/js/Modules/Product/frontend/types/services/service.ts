/**
 * Service types for the frontend.
 */
import type { LucideIcon } from 'lucide-react';

/** A published service as `ServiceController` sends it (`ServiceResource`). */
export interface Service {
    id: number;
    name: string;
    slug: string;
    /** Rich-text HTML: an intro paragraph and a bullet list of what is included. */
    description: string | null;
    /** Resolved public URL of the image, when one is uploaded. */
    image_url: string | null;
    sort_order: number | null;
    is_featured: boolean;
    seo_meta_title?: string | null;
    seo_meta_description?: string | null;
}

/** One paragraph or heading of a service description, as plain text. */
export interface ServiceTextBlock {
    text: string;
    heading: boolean;
}

/** Plain-text parts of a service's rich-text description, ready to lay out. */
export interface ServiceContent {
    /** The first paragraph: what the service is. */
    lead: string;
    /** The rest of the description: paragraphs and headings, in order. */
    paragraphs: ServiceTextBlock[];
    /** The bullet items: what the service includes. */
    scope: string[];
    /** One-line summary for rows and cards: the meta description, or the lead. */
    summary: string;
    Icon: LucideIcon;
}

export interface ServicesIndexProps {
    services: Service[];
    [key: string]: unknown;
}

export interface ServiceShowProps {
    service: Service;
    /** A few other published services, featured first. */
    others: Service[];
    [key: string]: unknown;
}
