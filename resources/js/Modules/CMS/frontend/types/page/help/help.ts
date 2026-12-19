import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

/** Subset of the `configuration` prop shared by `HandleInertiaRequests::share()`. */
export interface HelpConfigurationProps {
    [key: string]: unknown;
    configuration?: {
        configuration: {
            name: string | null;
            email: string | null;
            phone: string | null;
        };
    };
}

export interface HelpQuestion {
    question: string;
    answer: ReactNode;
}

export interface HelpTopic {
    /** Anchor id the topic cards link to. */
    id: string;
    title: string;
    description: string;
    Icon: LucideIcon;
    questions: HelpQuestion[];
}

export interface HelpCenter {
    topics: HelpTopic[];
    supportEmail: string | null;
    supportPhone: string | null;
}
