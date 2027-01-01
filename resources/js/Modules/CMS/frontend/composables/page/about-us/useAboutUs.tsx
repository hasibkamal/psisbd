import { usePage } from '@inertiajs/react';
import {
    Boxes,
    ClipboardCheck,
    HardHat,
    Headset,
    Lightbulb,
    Ruler,
    ScanSearch,
} from 'lucide-react';

import { buildCategoryProductsUrl } from '@/Core/Frontend/utils/productLinks';
import type {
    AboutUs,
    AboutUsFact,
    AboutUsScope,
    AboutUsScopeItemData,
    AboutUsSharedProps,
} from '@/Modules/CMS/frontend/types/page/about-us/about-us';

const DEFAULT_NAME = 'Power Strike Industrial Solution';

const DEFAULT_SUMMARY =
    'We are an industrial engineering company in Bangladesh. We supply electrical, instrumentation and automation equipment and provide the engineers to design, install, commission and maintain it, from LV/MV/HV power and switchgear to PLC, SCADA and building systems.';

/*
 * Photos are free-licence stock (no attribution required), saved in public/images/about:
 * hero-substation      unsplash.com/photos/VuR4oHZ3ucc   (American Public Power Association)
 * technician-testing   pexels.com/photo/14319099
 * engineer-hmi         pexels.com/photo/37769419
 * automation-panel     unsplash.com/photos/6mJzISk_Ib4   (used by the Contact page)
 * distribution-board   pexels.com/photo/28950842        (no longer used)
 * Replace them with the company's own site photos when available.
 */
const IMAGE_BASE = '/images/about';

/** "5 services", "1 service": a count with its noun. */
function plural(
    count: number,
    singular: string,
    pluralForm = `${singular}s`,
): string {
    return `${count.toLocaleString()} ${count === 1 ? singular : pluralForm}`;
}

/** "a, b and c" */
function listSentence(parts: string[]): string {
    return parts.length > 1
        ? `${parts.slice(0, -1).join(', ')} and ${parts.at(-1)}`
        : (parts[0] ?? '');
}

/**
 * About page content. Company facts come from the site configuration and live catalogue
 * counts, and the scope comes from the company profile, so a fact that isn't set is left
 * out instead of being filled with an invented claim.
 */
export function useAboutUs(): AboutUs {
    const {
        configuration,
        catalogueCounts,
        scopeServices = [],
        scopeConsultations = [],
        scopeCategories = [],
    } = usePage<AboutUsSharedProps>().props;
    const site = configuration?.configuration;
    const siteName = site?.name?.trim() || DEFAULT_NAME;
    const phone = site?.phone?.trim() || null;
    const email = site?.email?.trim() || null;
    const address = site?.address?.trim() || null;

    const facts: AboutUsFact[] = [
        { label: 'Company', value: siteName },
        {
            label: 'What we do',
            links: [
                { label: 'Engineering services', href: '/services' },
                { label: 'Consultations', href: '/consultations' },
                { label: 'Equipment supply', href: '/products' },
            ],
        },
    ];

    const services = catalogueCounts?.services ?? scopeServices.length;
    const consultations =
        catalogueCounts?.consultations ?? scopeConsultations.length;
    const products = catalogueCounts?.products ?? 0;
    const categories = catalogueCounts?.categories ?? scopeCategories.length;

    // Each tab links its cards to the page that item opens; empty tabs are left out.
    const withHref = (
        items: AboutUsScopeItemData[],
        href: (item: AboutUsScopeItemData) => string,
    ) => items.map((item) => ({ ...item, href: href(item) }));

    const scopes = (
        [
            {
                id: 'services',
                label: 'Services',
                total: Math.max(services, scopeServices.length),
                noun: 'services',
                href: '/services',
                cta: 'View service',
                containImages: false,
                Icon: HardHat,
                items: withHref(
                    scopeServices,
                    (item) => `/services/${item.slug}`,
                ),
            },
            {
                id: 'consultations',
                label: 'Consultations',
                total: Math.max(consultations, scopeConsultations.length),
                noun: 'consultations',
                href: '/consultations',
                cta: 'View consultation',
                containImages: false,
                Icon: Lightbulb,
                items: withHref(
                    scopeConsultations,
                    (item) => `/consultations/${item.slug}`,
                ),
            },
            {
                id: 'equipment',
                label: 'Equipment',
                total: Math.max(categories, scopeCategories.length),
                noun: 'categories',
                href: '/products',
                cta: 'Browse products',
                containImages: true,
                Icon: Boxes,
                items: withHref(scopeCategories, (item) =>
                    buildCategoryProductsUrl({ categorySlug: item.slug }),
                ),
            },
        ] satisfies AboutUsScope[]
    ).filter((scope) => scope.items.length > 0);

    const offer = [
        services > 0 && plural(services, 'engineering service'),
        consultations > 0 && plural(consultations, 'consultation'),
        categories > 0 &&
            plural(categories, 'product category', 'product categories'),
    ].filter((part): part is string => Boolean(part));

    if (offer.length > 0) {
        facts.push({ label: 'What we offer', value: listSentence(offer) });
    }

    if (products > 0) {
        facts.push({
            label: 'Product catalogue',
            value:
                categories > 0
                    ? `${products.toLocaleString()} products in ${categories.toLocaleString()} categories`
                    : `${products.toLocaleString()} products`,
            href: '/products',
        });
    }

    if (address) {
        facts.push({
            label: 'Head office',
            value: address,
            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
            external: true,
        });
    }

    if (phone) {
        facts.push({
            label: 'Phone',
            value: phone,
            href: `tel:${phone.replace(/\s/g, '')}`,
        });
    }

    if (email) {
        facts.push({ label: 'Email', value: email, href: `mailto:${email}` });
    }

    return {
        siteName,
        summary: site?.description?.trim() || DEFAULT_SUMMARY,
        story: [
            'Plants and buildings depend on power and control systems that cannot afford to stop. When something fails, the equipment, the engineers and the know-how are usually spread across several suppliers, and the time lost between them is time the line stands still.',
            `${siteName} brings them together. We source the equipment, engineer and install the system, and stay on to maintain it, so you deal with one team that is responsible from the first survey to the last spare part.`,
        ],
        images: {
            hero: {
                src: `${IMAGE_BASE}/hero-substation.webp`,
                alt: 'Power transformer and switchgear in an electrical substation',
            },
            heroInset: {
                src: `${IMAGE_BASE}/technician-testing.webp`,
                alt: 'Technician in insulated gloves testing a control panel with a multimeter',
            },
            story: {
                src: `${IMAGE_BASE}/engineer-hmi.webp`,
                alt: 'Engineer in a hard hat operating an HMI touch panel on a plant',
            },
        },
        facts,
        scopeSummary:
            offer.length > 0
                ? `${listSentence(offer)}, all handled by one team.`
                : 'Engineering services, consultations and equipment supply, all handled by one team.',
        scopes,
        steps: [
            {
                id: 'assess',
                title: 'Assess',
                description:
                    'We visit the site, review drawings and understand the problem before proposing anything.',
                Icon: ScanSearch,
                offer: { label: 'Consultations', href: '/consultations' },
            },
            {
                id: 'engineer',
                title: 'Engineer',
                description:
                    'We design the solution and select equipment to your specification and standards.',
                Icon: Ruler,
                offer: { label: 'Engineering services', href: '/services' },
            },
            {
                id: 'deliver',
                title: 'Supply & install',
                description:
                    'We supply original equipment, then install, test and commission it with documentation.',
                Icon: ClipboardCheck,
                offer: { label: 'Equipment supply', href: '/products' },
            },
            {
                id: 'support',
                title: 'Support',
                description:
                    'We stay on for maintenance, spare parts and troubleshooting after handover.',
                Icon: Headset,
                offer: { label: 'Maintenance support', href: '/services' },
            },
        ],
    };
}
