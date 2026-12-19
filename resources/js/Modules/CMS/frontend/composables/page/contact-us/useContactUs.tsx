import { usePage } from '@inertiajs/react';
import {
    CircleHelp,
    ClipboardList,
    FileText,
    LifeBuoy,
    Mail,
    MessageSquareText,
    PackageSearch,
    Phone,
    Store,
    Truck,
    UserRound,
} from 'lucide-react';

import type {
    ContactUs,
    ContactUsChannel,
    ContactUsSharedProps,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';
import cms from '@/routes/cms';
import { create as inquiriesCreate } from '@/routes/inquiries';
import { index as ordersIndex } from '@/routes/orders';
import { create as rfqsCreate } from '@/routes/rfqs';

// Google Maps embed of the office (House 16, Road 13, Niketon), provided by the site owner.
const OFFICE_MAP_EMBED_URL =
    'https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d1447.4465422152148!2d90.40642888493917!3d23.77275650826105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1shouse%2016%20road%2013%20niketon!5e0!3m2!1sen!2sbd!4v1789468386715!5m2!1sen!2sbd';

/**
 * Contact page content. Email, phone and address come from the site configuration, so the
 * page follows whatever the admin sets and hides a channel that isn't configured. Routes point
 * only at flows the storefront really has. RFQs and orders need a signed-in account; inquiries
 * are open to guests.
 */
export function useContactUs(): ContactUs {
    const { configuration } = usePage<ContactUsSharedProps>().props;
    const site = configuration?.configuration;
    const siteName = site?.name ?? 'Website';
    const email = site?.email?.trim();
    const phone = site?.phone?.trim();
    const address = site?.address?.trim();

    const channels: ContactUsChannel[] = [];

    if (email) {
        channels.push({
            id: 'email',
            label: 'Email',
            value: email,
            href: `mailto:${email}`,
            actionLabel: 'Send an email',
            Icon: Mail,
        });
    }

    if (phone) {
        channels.push({
            id: 'phone',
            label: 'Phone',
            value: phone,
            href: `tel:${phone.replace(/[^\d+]/g, '')}`,
            actionLabel: 'Call now',
            Icon: Phone,
        });
    }

    return {
        siteName,
        channels,
        routes: [
            {
                id: 'rfq',
                question: 'Need a price for something not listed?',
                description:
                    'Post an RFQ with specifications, quantities and drawings to receive a formal quotation.',
                actionLabel: 'Post an RFQ',
                href: rfqsCreate(),
                requiresSignIn: true,
                Icon: FileText,
            },
            {
                id: 'inquiry',
                question: 'Question about a listed product?',
                description:
                    'Send an inquiry with the products and quantities you need, and our team replies with an offer.',
                actionLabel: 'Send an inquiry',
                href: inquiriesCreate(),
                requiresSignIn: false,
                Icon: MessageSquareText,
            },
            {
                id: 'orders',
                question: 'Following up on an order?',
                description:
                    'Check the status, delivery and payment of every order from your account.',
                actionLabel: 'View your orders',
                href: ordersIndex(),
                requiresSignIn: true,
                Icon: Truck,
            },
            {
                id: 'help',
                question: 'Looking for a quick answer?',
                description:
                    'Guides on ordering, quotations, payments and managing your account.',
                actionLabel: 'Visit the Help Center',
                href: cms.help.index(),
                requiresSignIn: false,
                Icon: LifeBuoy,
            },
        ],
        topics: [
            { id: 'quotation', label: 'Quotation or pricing', Icon: FileText },
            { id: 'product', label: 'Product question', Icon: PackageSearch },
            { id: 'order', label: 'An existing order', Icon: ClipboardList },
            { id: 'selling', label: `Selling on ${siteName}`, Icon: Store },
            { id: 'account', label: 'My account', Icon: UserRound },
            { id: 'other', label: 'Something else', Icon: CircleHelp },
        ],
        office: address
            ? {
                  address,
                  directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
                  mapEmbedUrl: OFFICE_MAP_EMBED_URL,
              }
            : null,
    };
}
