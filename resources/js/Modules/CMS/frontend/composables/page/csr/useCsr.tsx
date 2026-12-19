import { usePage } from '@inertiajs/react';
import {
    GraduationCap,
    HardHat,
    Handshake,
    Leaf,
    Scale,
    Users,
} from 'lucide-react';

import type {
    Csr,
    CsrSharedProps,
} from '@/Modules/CMS/frontend/types/page/csr/csr';
import { index as aboutIndex } from '@/routes/cms/about';
import { index as contactIndex } from '@/routes/cms/contact';

/**
 * Corporate Social Responsibility page content. The copy is written as
 * commitments rather than results, and only ties them to features the
 * marketplace actually has (verified listings, quotations, digital invoices
 * and challans, shipment tracking).
 */
export function useCsr(): Csr {
    const { configuration } = usePage<CsrSharedProps>().props;
    const siteName = configuration?.configuration?.name ?? '';

    return {
        siteName,
        focusAreas: [
            {
                id: 'responsible-sourcing',
                title: 'Responsible sourcing',
                description:
                    'We work with suppliers who share our standards on product quality, honest information and fair dealing, and we review listings before they reach buyers.',
                Icon: Handshake,
            },
            {
                id: 'environment',
                title: 'Environmental care',
                description:
                    'We look for ways to cut waste across the buying process, from paperless documents to planning shipments so fewer trips are needed.',
                Icon: Leaf,
            },
            {
                id: 'safety',
                title: 'Safety at work',
                description:
                    'Industrial products keep sites running. We encourage clear specifications and genuine products so the people using them can work safely.',
                Icon: HardHat,
            },
            {
                id: 'ethics',
                title: 'Ethical business',
                description:
                    'Clear pricing, honest quotations and records for every order. We hold ourselves to the same standards we expect from our partners.',
                Icon: Scale,
            },
            {
                id: 'community',
                title: 'Community support',
                description:
                    'We aim to support the communities around our customers, suppliers and team, especially the small businesses that make up local industry.',
                Icon: Users,
            },
            {
                id: 'skills',
                title: 'Skills and growth',
                description:
                    'We help businesses of every size buy with confidence by making product information easy to find, compare and understand.',
                Icon: GraduationCap,
            },
        ],
        commitments: [
            {
                id: 'verified-listings',
                title: 'Verified listings',
                description:
                    'Products are reviewed and verified items are clearly marked, so buyers know what they are getting.',
            },
            {
                id: 'fair-pricing',
                title: 'Fair, clear pricing',
                description:
                    'Prices and quotations are shown up front, with tax, discount and shipping cost listed on every order.',
            },
            {
                id: 'paperless',
                title: 'Less paper',
                description:
                    'Invoices, challans and order records are kept digitally, so there is less printing and nothing gets lost.',
            },
            {
                id: 'tracked-delivery',
                title: 'Accountable delivery',
                description:
                    'Every shipment is tracked step by step, so buyers and suppliers can plan ahead and avoid wasted trips.',
            },
        ],
        primaryCta: { label: 'Partner with us', href: contactIndex() },
        secondaryCta: { label: `About ${siteName}`, href: aboutIndex() },
    };
}
