/**
 * Consultation types for the frontend.
 */
import type { LucideIcon } from 'lucide-react';

/** A published consultation as `ConsultationController` sends it (`ConsultationResource`). */
export interface Consultation {
    id: number;
    name: string;
    slug: string;
    /** Rich-text HTML: an intro paragraph and a bullet list of what you receive. */
    description: string | null;
    /** Resolved public URL of the image, when one is uploaded. */
    image_url: string | null;
    sort_order: number | null;
    is_featured: boolean;
    seo_meta_title?: string | null;
    seo_meta_description?: string | null;
}

/** One paragraph or heading of a consultation description, as plain text. */
export interface ConsultationTextBlock {
    text: string;
    heading: boolean;
}

/** Plain-text parts of a consultation's rich-text description, ready to lay out. */
export interface ConsultationContent {
    /** The first paragraph: what the consultation is. */
    lead: string;
    /** The rest of the description: paragraphs and headings, in order. */
    paragraphs: ConsultationTextBlock[];
    /** The bullet items: what the client receives. */
    deliverables: string[];
    /** One-line summary for cards: the meta description, or the lead. */
    summary: string;
    Icon: LucideIcon;
}

export interface ConsultationsIndexProps {
    consultations: Consultation[];
    [key: string]: unknown;
}

export interface ConsultationShowProps {
    consultation: Consultation;
    /** A few other published consultations, featured first. */
    others: Consultation[];
    [key: string]: unknown;
}
