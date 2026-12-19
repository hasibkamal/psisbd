import { usePage } from '@inertiajs/react';
import {
    BadgeCheck,
    Boxes,
    Building2,
    ClipboardCheck,
    CreditCard,
    FileText,
    Handshake,
    MessageSquareText,
    ReceiptText,
    Store,
    Truck,
    UserRound,
} from 'lucide-react';

import type {
    AboutUs,
    AboutUsSharedProps,
} from '@/Modules/CMS/frontend/types/page/about-us/about-us';
import { register } from '@/routes';
import { index as productsIndex } from '@/routes/products';
import { create as inquiriesCreate } from '@/routes/inquiries';
import { create as rfqsCreate } from '@/routes/rfqs';

/** Most category cards shown in the industries strip. */
const INDUSTRY_LIMIT = 10;

/**
 * About page content. The headline figures come from the page's own
 * `catalogueCounts` prop (counted live from the database), and the
 * category names come from the shared `categoryMenu` prop. The copy describes flows the platform actually supports
 * (order requests confirmed by the team, RFQs with quotation validity, company
 * credit, listing review).
 */
export function useAboutUs(): AboutUs {
    const {
        configuration,
        categoryMenu = [],
        catalogueCounts,
    } = usePage<AboutUsSharedProps>().props;
    const site = configuration?.configuration;
    const siteName = site?.name ?? '';

    // The team signs a short note on the About page.
    const message = {
        title: `Why we built ${siteName}`,
        paragraphs: [
            'Buying industrial products has long meant calling around for prices, waiting on quotations and hoping the order arrives when the job needs it.',
            `We built ${siteName} to change that: one marketplace where you can find what you need, see a clear price and stay informed until it arrives. Thank you for being part of it.`,
        ],
        author: `The ${siteName} team`,
        role: null,
        photo: null,
    };

    const stats = [
        { label: 'Categories', value: catalogueCounts?.categories ?? 0 },
    ].filter((stat) => stat.value > 0);

    // Gallery cards: the featured categories (or the first ones when none is featured), each
    // carrying the category's own image.
    const featuredCategories = categoryMenu.filter(
        (category) => category.is_featured,
    );
    const industries = (
        featuredCategories.length > 0 ? featuredCategories : categoryMenu
    )
        .slice(0, INDUSTRY_LIMIT)
        .map((category) => ({
            id: String(category.id),
            name: category.name,
            image: category.image ? `/storage/${category.image}` : '',
            alt: category.name,
        }));

    return {
        siteName,
        stats,
        featuredCapability: {
            id: 'catalogue',
            title: 'One catalogue for industrial buying',
            description:
                'Find the parts, tools and materials your work depends on, organised the way engineers and buyers look for them.',
            Icon: Boxes,
            highlights: [
                'Browse by category',
                'Fixed, range or on-request pricing on every product',
                'Compare up to four products side by side',
            ],
            link: { label: 'Browse products', href: productsIndex() },
        },
        capabilities: [
            {
                id: 'rfq',
                title: 'Requests for quotation',
                description:
                    'Describe what you need, even if it isn’t listed, attach drawings, and receive a quotation with a clear validity date.',
                Icon: FileText,
                link: { label: 'Post an RFQ', href: rfqsCreate() },
            },
            {
                id: 'inquiries',
                title: 'Purchase inquiries',
                description:
                    'Ask about listed products with the quantities you need, and our team replies with an offer.',
                Icon: MessageSquareText,
                link: { label: 'Send an inquiry', href: inquiriesCreate() },
            },
            {
                id: 'order-requests',
                title: 'Confirmed order requests',
                description:
                    'Order from your cart. Our team confirms quantities and pricing before it becomes an order.',
                Icon: ClipboardCheck,
            },
            {
                id: 'credit',
                title: 'Credit for companies',
                description:
                    'Approved companies can buy on credit within an agreed limit and credit period.',
                Icon: CreditCard,
            },
            {
                id: 'delivery',
                title: 'Delivery that fits the job',
                description:
                    'Courier, air or sea freight, or pickup, with an expected delivery date shown on your confirmed orders.',
                Icon: Truck,
            },
        ],
        steps: [
            {
                id: 'discover',
                title: 'Discover',
                description:
                    'Search the catalogue by category and sub-category, check pricing and compare products.',
            },
            {
                id: 'request',
                title: 'Request',
                description:
                    'Send an order request, an RFQ or an inquiry, whichever fits what you need.',
            },
            {
                id: 'confirm',
                title: 'Confirm',
                description:
                    'Our team reviews it, confirms price and quantity, and sources the goods.',
            },
            {
                id: 'receive',
                title: 'Receive',
                description:
                    'Goods are dispatched by the right delivery method, and you follow status and payment in your account.',
            },
        ],
        audiences: [
            {
                id: 'customers',
                label: 'Customers',
                title: 'For individual buyers',
                description:
                    'Buy industrial products for your own projects, with the same tools businesses use.',
                points: [
                    'Send order requests, RFQs and inquiries',
                    'Follow order and payment status in your account',
                    'Compare products before you commit',
                ],
                Icon: UserRound,
                image: '/images/about/audience-customers.webp',
                imageAlt: 'Buyer checking a part with a digital caliper',
                cta: { label: 'Create an account', href: register() },
            },
            {
                id: 'companies',
                label: 'Companies',
                title: 'For teams buying for a business',
                description:
                    'Link your account to your registered company and buy together.',
                points: [
                    'Authorised members see the requests placed for your company',
                    'Credit accounts with an agreed limit and credit period',
                    'Quotations with clear validity dates',
                ],
                Icon: Building2,
                image: '/images/about/audience-companies.webp',
                imageAlt: 'Team reviewing an order together on site',
                cta: { label: 'Register your company', href: register() },
            },
            {
                id: 'vendors',
                label: 'Vendors',
                title: `For suppliers selling on ${siteName}`,
                description:
                    'Reach buyers across every category of the catalogue.',
                points: [
                    'Product listings reviewed before they are published',
                    'Receive RFQs for the products you supply',
                    'Accept purchase orders from your vendor dashboard',
                ],
                Icon: Store,
                image: '/images/about/audience-vendors.webp',
                imageAlt: 'Supplier packing an order for dispatch',
                cta: { label: 'Become a vendor', href: register() },
            },
        ],
        // Tags name only product types the catalogue actually lists. Photos: the electrical shot is the
        // site's own; the rest are Unsplash License (free, no attribution).
        industries,
        principles: [
            {
                id: 'clear-pricing',
                title: 'Clear pricing',
                description:
                    'Fixed, range or on-request prices, confirmed in your quotation or order before you commit.',
                Icon: ReceiptText,
            },
            {
                id: 'reviewed-listings',
                title: 'Reviewed listings',
                description: `Every product listing is checked by our team before it goes live on ${siteName}.`,
                Icon: BadgeCheck,
            },
            {
                id: 'built-for-business',
                title: 'Built for business',
                description:
                    'Company accounts, credit terms and purchase orders that match how businesses really buy.',
                Icon: Building2,
            },
            {
                id: 'follow-through',
                title: 'People who follow through',
                description: `The ${siteName} team confirms every order request and stays involved through delivery.`,
                Icon: Handshake,
            },
        ],
        message,
    };
}
