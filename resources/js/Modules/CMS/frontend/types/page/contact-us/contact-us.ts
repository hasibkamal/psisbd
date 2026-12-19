import type { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

export type ContactUsHref = ComponentProps<typeof Link>['href'];

/** Subset of the props shared by `HandleInertiaRequests::share()` that the Contact page reads. */
export interface ContactUsSharedProps {
    [key: string]: unknown;
    configuration?: {
        configuration: {
            name: string | null;
            email: string | null;
            phone: string | null;
            address: string | null;
        };
    };
}

/** A direct line (email or phone) shown in the hero panel. */
export interface ContactUsChannel {
    id: 'email' | 'phone';
    label: string;
    value: string;
    href: string;
    actionLabel: string;
    Icon: LucideIcon;
}

/** A self-service route that answers a request faster than a message would. */
export interface ContactUsRoute {
    id: string;
    question: string;
    description: string;
    actionLabel: string;
    href: ContactUsHref;
    requiresSignIn: boolean;
    Icon: LucideIcon;
}

/** A topic the visitor picks in the first step of the form. */
export interface ContactUsTopic {
    id: string;
    label: string;
    Icon: LucideIcon;
}

export interface ContactUsOffice {
    address: string;
    directionsUrl: string;
    /** Google Maps embed for the office, shown as an interactive map. */
    mapEmbedUrl: string;
}

export interface ContactUs {
    siteName: string;
    channels: ContactUsChannel[];
    routes: ContactUsRoute[];
    topics: ContactUsTopic[];
    office: ContactUsOffice | null;
}

export interface ContactUsFormValues {
    topic: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    message: string;
}

export type ContactUsFormField = keyof ContactUsFormValues;

export type ContactUsFormErrors = Partial<Record<ContactUsFormField, string>>;

export type ContactUsFormStep = 'topic' | 'details' | 'message';
