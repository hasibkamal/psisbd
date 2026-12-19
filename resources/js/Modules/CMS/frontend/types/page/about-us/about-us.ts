import type { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

export type AboutUsHref = ComponentProps<typeof Link>['href'];

/** Subset of the props shared by `HandleInertiaRequests::share()` that the About page reads. */
export interface AboutUsSharedProps {
    [key: string]: unknown;
    configuration?: {
        configuration: {
            name: string | null;
        };
    };
    categoryMenu?: {
        id: number;
        name: string;
        image: string | null;
        is_featured: boolean;
    }[];
    catalogueCounts?: {
        categories: number;
    };
}

export interface AboutUsStat {
    label: string;
    value: number;
}

export interface AboutUsLink {
    label: string;
    href: AboutUsHref;
}

export interface AboutUsCapability {
    id: string;
    title: string;
    description: string;
    Icon: LucideIcon;
    link?: AboutUsLink;
}

export interface AboutUsStep {
    id: string;
    title: string;
    description: string;
}

export interface AboutUsAudience {
    id: string;
    label: string;
    title: string;
    description: string;
    points: string[];
    Icon: LucideIcon;
    /** Panel photo for this audience; files live under `public/images/about`. */
    image: string;
    imageAlt: string;
    cta: AboutUsLink;
}

export interface AboutUsPrinciple {
    id: string;
    title: string;
    description: string;
    Icon: LucideIcon;
}

/** An industry card in the filmstrip; photos are pre-sized 3:4 WebP under `public/images/about`. */
export interface AboutUsIndustry {
    id: string;
    name: string;
    image: string;
    alt: string;
}

/** The closing letter: the CEO's message from site configuration, or the team's note when none is set. */
export interface AboutUsMessage {
    title: string;
    paragraphs: string[];
    author: string;
    role: string | null;
    photo: string | null;
}

export interface AboutUs {
    siteName: string;
    stats: AboutUsStat[];
    featuredCapability: AboutUsCapability & { highlights: string[] };
    capabilities: AboutUsCapability[];
    steps: AboutUsStep[];
    audiences: AboutUsAudience[];
    industries: AboutUsIndustry[];
    principles: AboutUsPrinciple[];
    message: AboutUsMessage;
}
