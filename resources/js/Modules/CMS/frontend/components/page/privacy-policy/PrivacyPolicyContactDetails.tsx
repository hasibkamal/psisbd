import { Mail, MapPin, Phone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '@/Core/Shared/utils/utils';
import type { PrivacyPolicyContact } from '@/Modules/CMS/frontend/types/page/privacy-policy/privacy-policy';

interface ContactItem {
    label: string;
    value: string;
    href?: string;
    Icon: LucideIcon;
}

/** Sharp cell grid of the configured contact channels; hidden entirely when none are set. */
export default function PrivacyPolicyContactDetails({
    email,
    phone,
    address,
}: PrivacyPolicyContact) {
    const channels: ContactItem[] = [];

    if (email) {
        channels.push({
            label: 'Email',
            value: email,
            href: `mailto:${email}`,
            Icon: Mail,
        });
    }

    if (phone) {
        channels.push({
            label: 'Phone',
            value: phone,
            href: `tel:${phone.replace(/\s/g, '')}`,
            Icon: Phone,
        });
    }

    if (address) {
        channels.push({ label: 'Address', value: address, Icon: MapPin });
    }

    if (channels.length === 0) {
        return null;
    }

    // Email and phone share a row from `sm`; the address, or a lone channel, takes the full row.
    const pairCount = channels.filter(
        (item) => item.label !== 'Address',
    ).length;

    return (
        <div className="grid grid-cols-1 gap-px border border-gray-200 bg-gray-200 sm:grid-cols-2">
            {channels.map(({ label, value, href, Icon }) => (
                <div
                    key={label}
                    className={cn(
                        'flex min-w-0 gap-3 bg-white p-4',
                        (label === 'Address' || pairCount === 1) &&
                            'sm:col-span-2',
                    )}
                >
                    <span className="flex size-9 shrink-0 items-center justify-center border border-gray-200 text-primary">
                        <Icon className="size-4" />
                    </span>
                    <div className="min-w-0">
                        <p className="text-[11px] font-semibold tracking-[0.12em] text-gray-500 uppercase">
                            {label}
                        </p>
                        {href ? (
                            <a
                                href={href}
                                className="mt-0.5 block text-sm font-medium wrap-anywhere text-gray-900 transition-colors hover:text-primary"
                            >
                                {value}
                            </a>
                        ) : (
                            <p className="mt-0.5 text-sm font-medium wrap-anywhere text-gray-900">
                                {value}
                            </p>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
