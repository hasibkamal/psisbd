import type { ReactNode } from 'react';

/** Subset of the `configuration` prop shared by `HandleInertiaRequests::share()`. */
export interface PrivacyPolicyConfigurationProps {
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

export interface PrivacyPolicySection {
    /** Anchor id the table of contents links to. */
    id: string;
    title: string;
    content: ReactNode;
}

export interface PrivacyPolicyCookie {
    name: string;
    purpose: string;
    type: string;
}

export interface PrivacyPolicyContact {
    email: string | null;
    phone: string | null;
    address: string | null;
}

export interface PrivacyPolicy {
    lastUpdated: {
        /** Human-readable date shown on the page. */
        label: string;
        /** ISO date for the `<time>` element. */
        dateTime: string;
    };
    sections: PrivacyPolicySection[];
}
