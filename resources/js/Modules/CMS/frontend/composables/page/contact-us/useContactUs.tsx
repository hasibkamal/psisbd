import { usePage } from '@inertiajs/react';
import {
    Boxes,
    CircleHelp,
    Lightbulb,
    Mail,
    MapPin,
    Phone,
    Wrench,
} from 'lucide-react';

import type {
    ContactUs,
    ContactUsChannel,
    ContactUsSharedProps,
    ContactUsSocial,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

const DEFAULT_NAME = 'Power Strike Industrial Solution';

/** Admins may save social links without a scheme (`facebook.com/…`). */
function externalUrl(value: string): string {
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

/**
 * Contact page content. Phone, email, address and socials come from the site configuration,
 * so a channel the admin hasn't set is simply left out, and the map follows the saved address.
 */
export function useContactUs(): ContactUs {
    const { configuration } = usePage<ContactUsSharedProps>().props;
    const site = configuration?.configuration;
    const phone = site?.phone?.trim() || null;
    const email = site?.email?.trim() || null;
    const address = site?.address?.trim() || null;

    // Phone first: most business buyers prefer to talk to a person (NN/g).
    const channels: ContactUsChannel[] = [];

    if (phone) {
        channels.push({
            id: 'phone',
            label: 'Call us',
            value: phone,
            href: `tel:${phone.replace(/\s/g, '')}`,
            copyable: true,
            Icon: Phone,
        });
    }

    if (email) {
        channels.push({
            id: 'email',
            label: 'Email us',
            value: email,
            href: `mailto:${email}`,
            copyable: true,
            Icon: Mail,
        });
    }

    const directionsUrl = address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
        : '';

    if (address) {
        channels.push({
            id: 'address',
            label: 'Visit us',
            value: address,
            href: directionsUrl,
            external: true,
            copyable: true,
            Icon: MapPin,
        });
    }

    const socials: ContactUsSocial[] = (
        [
            ['linkedin', 'LinkedIn', site?.linkedin],
            ['facebook', 'Facebook', site?.facebook],
            ['youtube', 'YouTube', site?.youtube],
            ['instagram', 'Instagram', site?.instagram],
            ['twitter', 'X (Twitter)', site?.twitter],
        ] as const
    )
        .filter(([, , url]) => Boolean(url?.trim()))
        .map(([id, label, url]) => ({
            id,
            label,
            href: externalUrl((url as string).trim()),
        }));

    return {
        siteName: site?.name?.trim() || DEFAULT_NAME,
        channels,
        socials,
        topics: [
            { id: 'products', label: 'Products & spare parts', Icon: Boxes },
            { id: 'services', label: 'Engineering services', Icon: Wrench },
            { id: 'consultations', label: 'Consultations', Icon: Lightbulb },
            { id: 'other', label: 'Something else', Icon: CircleHelp },
        ],
        nextSteps: [
            'We pass it to the right engineer.',
            'They review your requirement.',
            'We reply by email or phone.',
        ],
        // Free-licence stock (pexels.com/photo/14319099), saved in public/images/about.
        heroImage: {
            src: '/images/about/technician-testing.webp',
            alt: 'Technician in insulated gloves testing a control panel with a multimeter',
        },
        // Free-licence stock (unsplash.com/photos/6mJzISk_Ib4), saved in public/images/about.
        sideImage: {
            src: '/images/about/automation-panel.webp',
            alt: 'Automation control cabinet with terminal blocks and I/O modules',
        },
        office: address
            ? {
                  address,
                  directionsUrl,
                  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed`,
              }
            : null,
    };
}
