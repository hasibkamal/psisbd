import type { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

export type CsrHref = ComponentProps<typeof Link>['href'];

/** Subset of the props shared by `HandleInertiaRequests::share()` that the CSR page reads. */
export interface CsrSharedProps {
    [key: string]: unknown;
    configuration?: {
        configuration: {
            name: string | null;
        };
    };
}

/** One area the CSR programme focuses on. */
export interface CsrFocusArea {
    id: string;
    title: string;
    description: string;
    Icon: LucideIcon;
}

/** A commitment showing how a focus area is put into practice on the marketplace. */
export interface CsrCommitment {
    id: string;
    title: string;
    description: string;
}

export interface CsrLink {
    label: string;
    href: CsrHref;
}

export interface Csr {
    siteName: string;
    focusAreas: CsrFocusArea[];
    commitments: CsrCommitment[];
    primaryCta: CsrLink;
    secondaryCta: CsrLink;
}
