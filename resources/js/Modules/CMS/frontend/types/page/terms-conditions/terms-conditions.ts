import type { ReactNode } from 'react';

/** Subset of the `configuration` prop shared by `HandleInertiaRequests::share()`. */
export interface TermsConditionsConfigurationProps {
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

export interface TermsConditionsSection {
    /** Anchor id the table of contents links to. */
    id: string;
    title: string;
    content: ReactNode;
}

export interface TermsConditionsContact {
    email: string | null;
    phone: string | null;
    address: string | null;
}

export interface TermsConditions {
    lastUpdated: {
        /** Human-readable date shown on the page. */
        label: string;
        /** ISO date for the `<time>` element. */
        dateTime: string;
    };
    /** One-line description shown under the page title. */
    summary: string;
    sections: TermsConditionsSection[];
}
