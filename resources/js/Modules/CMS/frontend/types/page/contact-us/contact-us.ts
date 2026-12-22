import type { LucideIcon } from 'lucide-react';

/** Subset of the props shared by `HandleInertiaRequests::share()` that the Contact page reads. */
export interface ContactUsSharedProps {
    [key: string]: unknown;
    configuration?: {
        configuration?: {
            name?: string | null;
            email?: string | null;
            phone?: string | null;
            address?: string | null;
            facebook?: string | null;
            linkedin?: string | null;
            youtube?: string | null;
            twitter?: string | null;
            instagram?: string | null;
        };
    };
}

/** A direct way to reach the team. */
export interface ContactUsChannel {
    id: 'phone' | 'email' | 'address';
    label: string;
    value: string;
    href: string;
    /** Opens in a new tab (Google Maps directions). */
    external?: boolean;
    /** Offer a copy-to-clipboard button. */
    copyable?: boolean;
    Icon: LucideIcon;
}

/** A social profile from the site configuration. */
export interface ContactUsSocial {
    id: string;
    label: string;
    href: string;
}

/** A topic chip at the top of the form; routes the message to the right engineer. */
export interface ContactUsTopic {
    id: string;
    label: string;
    Icon: LucideIcon;
}

export interface ContactUsOffice {
    address: string;
    directionsUrl: string;
    /** Google Maps embed built from the configured address. */
    mapEmbedUrl: string;
}

export interface ContactUsImage {
    src: string;
    alt: string;
}

export interface ContactUs {
    siteName: string;
    channels: ContactUsChannel[];
    socials: ContactUsSocial[];
    topics: ContactUsTopic[];
    /** What happens after the visitor sends a message. */
    nextSteps: string[];
    heroImage: ContactUsImage;
    /** Photo at the top of the "What happens next" card. */
    sideImage: ContactUsImage;
    office: ContactUsOffice | null;
}

export interface ContactUsFormValues {
    topic: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    message: string;
}

export type ContactUsFormField = keyof ContactUsFormValues;

export type ContactUsFormErrors = Partial<Record<ContactUsFormField, string>>;
