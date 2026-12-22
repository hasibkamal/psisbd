import { usePage } from '@inertiajs/react';
import {
    Building2,
    ClipboardCheck,
    Cpu,
    Gauge,
    HardHat,
    Headset,
    PackageCheck,
    PanelsTopLeft,
    PlugZap,
    Ruler,
    ScanSearch,
    Zap,
} from 'lucide-react';

import type {
    AboutUs,
    AboutUsFact,
    AboutUsScopeGroup,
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
 * automation-panel     unsplash.com/photos/6mJzISk_Ib4
 * distribution-board   pexels.com/photo/28950842
 * Replace them with the company's own site photos when available.
 */
const IMAGE_BASE = '/images/about';

const SERVICE_GROUPS: AboutUsScopeGroup[] = [
    {
        id: 'electrical',
        code: 'A',
        title: 'Electrical engineering (LV / MV / HV)',
        items: [
            'Power system design and installation',
            'Cabling, earthing and lightning protection',
            'Testing and commissioning',
        ],
        Icon: Zap,
    },
    {
        id: 'switchgear',
        code: 'B',
        title: 'Switchgear, substation & power distribution',
        items: [
            'Substation and RMU installation',
            'VCB, ACB and protection relays',
            'Distribution boards and power factor correction',
        ],
        Icon: PlugZap,
    },
    {
        id: 'mcc',
        code: 'C',
        title: 'MCC & industrial motor control',
        items: [
            'DOL, star-delta and soft starters',
            'VFD / VSD integration',
            'MCC panel building and retrofits',
        ],
        Icon: Gauge,
    },
    {
        id: 'instrumentation',
        code: 'D',
        title: 'Instrumentation & control',
        items: [
            'Transmitters, analysers and control valves',
            'Calibration and loop checks',
            'Control system wiring and integration',
        ],
        Icon: Ruler,
    },
    {
        id: 'automation',
        code: 'E',
        title: 'Industrial automation',
        items: [
            'PLC, HMI and SCADA programming',
            'DCS and industrial networks',
            'Upgrades and migrations',
        ],
        Icon: Cpu,
    },
    {
        id: 'building',
        code: 'F',
        title: 'Industrial & commercial building electrical',
        items: [
            'Lighting, fire alarm, CCTV and access control',
            'HVAC and lift electrical works',
            'Energy monitoring',
        ],
        Icon: Building2,
    },
    {
        id: 'maintenance',
        code: 'G',
        title: 'Maintenance & engineering support',
        items: [
            'Preventive and predictive maintenance',
            'Root cause analysis and shutdown support',
            'As-built documentation',
        ],
        Icon: HardHat,
    },
];

const SUPPLY_GROUPS: AboutUsScopeGroup[] = [
    {
        id: 'power',
        code: '01',
        title: 'Electrical power & distribution',
        items: ['Cables and accessories', 'Distribution boards'],
        Icon: Zap,
    },
    {
        id: 'substation',
        code: '02',
        title: 'Substation & switchgear',
        items: ['RMU, VCB, ACB, MCCB and MCB', 'Protection relays'],
        Icon: PlugZap,
    },
    {
        id: 'motor',
        code: '03',
        title: 'MCC & motor control',
        items: ['Contactors, starters and drives', 'Soft starters'],
        Icon: Gauge,
    },
    {
        id: 'instruments',
        code: '04',
        title: 'Instrumentation & control',
        items: ['Transmitters and gauges', 'Control valves'],
        Icon: Ruler,
    },
    {
        id: 'automation',
        code: '05',
        title: 'Industrial automation',
        items: ['PLC, HMI and I/O', 'Network components'],
        Icon: Cpu,
    },
    {
        id: 'building',
        code: '06',
        title: 'Building electrical & ELV',
        items: ['Lighting, fire and security systems', 'Domestic solar'],
        Icon: Building2,
    },
    {
        id: 'spares',
        code: '07',
        title: 'Maintenance spare parts',
        items: ['Original spares', 'Obsolete part sourcing'],
        Icon: PanelsTopLeft,
    },
    {
        id: 'materials',
        code: '08',
        title: 'Installation & maintenance materials',
        items: ['Glands, lugs and trays', 'Tools and consumables'],
        Icon: PackageCheck,
    },
];

/**
 * About page content. Company facts come from the site configuration and live catalogue
 * counts, and the scope comes from the company profile, so a fact that isn't set is left
 * out instead of being filled with an invented claim.
 */
export function useAboutUs(): AboutUs {
    const { configuration, catalogueCounts } =
        usePage<AboutUsSharedProps>().props;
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
        {
            label: 'Engineering scope',
            value: `${SERVICE_GROUPS.length} disciplines, from LV/MV/HV power to PLC, SCADA and building systems`,
        },
    ];

    const products = catalogueCounts?.products ?? 0;
    const categories = catalogueCounts?.categories ?? 0;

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
        scopes: [
            {
                id: 'services',
                label: 'Engineering services',
                summary:
                    'Seven disciplines our engineers design, install, commission and maintain.',
                image: {
                    src: `${IMAGE_BASE}/automation-panel.webp`,
                    alt: 'Automation control cabinet with terminal blocks and I/O modules',
                },
                cta: { label: 'View our services', href: '/services' },
                groups: SERVICE_GROUPS,
            },
            {
                id: 'supply',
                label: 'Equipment supply',
                summary:
                    'Eight product ranges we source, from cables to PLCs and spare parts.',
                image: {
                    src: `${IMAGE_BASE}/distribution-board.webp`,
                    alt: 'Distribution board fitted with miniature circuit breakers and colour-coded wiring',
                },
                cta: { label: 'Browse products', href: '/products' },
                groups: SUPPLY_GROUPS,
            },
        ],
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
