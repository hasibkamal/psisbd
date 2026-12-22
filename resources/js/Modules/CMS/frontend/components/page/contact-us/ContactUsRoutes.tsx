import { createElement } from 'react';

import ContactUsCopyButton from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsCopyButton';
import type {
    ContactUs,
    ContactUsChannel,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsRoutesProps = Pick<
    ContactUs,
    'channels' | 'socials' | 'nextSteps' | 'sideImage'
>;

const COPY_LABELS: Record<ContactUsChannel['id'], string> = {
    phone: 'Phone number',
    email: 'Email address',
    address: 'Address',
};

/**
 * Sidebar beside the form: the company's phone, email and address (each with a copy button)
 * and social profiles from the site settings, then what happens after a message is sent.
 */
export default function ContactUsRoutes({
    channels,
    socials,
    nextSteps,
    sideImage,
}: ContactUsRoutesProps) {
    return (
        <aside aria-label="Contact details" className="space-y-6">
            {(channels.length > 0 || socials.length > 0) && (
                <section
                    aria-labelledby="contact-direct"
                    className="rounded-3xl bg-white p-6 ring-1 ring-gray-200/80 sm:p-8"
                >
                    <h2
                        id="contact-direct"
                        className="text-lg font-semibold tracking-tight text-gray-900"
                    >
                        Contact details
                    </h2>

                    {channels.length > 0 && (
                        <ul className="mt-5 divide-y divide-gray-100">
                            {channels.map((channel) => (
                                <li
                                    key={channel.id}
                                    className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                                >
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary">
                                        {createElement(channel.Icon, {
                                            className: 'h-5 w-5',
                                        })}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm text-gray-500">
                                            {channel.label}
                                        </p>
                                        <a
                                            href={channel.href}
                                            {...(channel.external && {
                                                target: '_blank',
                                                rel: 'noopener noreferrer',
                                            })}
                                            className={`mt-0.5 block font-semibold wrap-anywhere text-gray-900 transition-colors hover:text-primary ${
                                                channel.id === 'phone'
                                                    ? 'text-lg'
                                                    : channel.id === 'address'
                                                      ? 'text-sm leading-relaxed'
                                                      : 'text-base'
                                            }`}
                                        >
                                            {channel.value}
                                            {channel.external && (
                                                <span className="sr-only">
                                                    {' '}
                                                    (opens Google Maps)
                                                </span>
                                            )}
                                        </a>
                                    </div>
                                    {channel.copyable && (
                                        <ContactUsCopyButton
                                            value={channel.value}
                                            label={COPY_LABELS[channel.id]}
                                        />
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}

                    {socials.length > 0 && (
                        <div
                            className={
                                channels.length > 0
                                    ? 'mt-6 border-t border-gray-100 pt-6'
                                    : 'mt-5'
                            }
                        >
                            <p className="text-sm text-gray-500">Follow us</p>
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {socials.map((social) => (
                                    <li key={social.id}>
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-gray-700 ring-1 ring-gray-200 transition-colors hover:bg-primary hover:text-white hover:ring-primary"
                                        >
                                            {social.label}
                                            <span className="sr-only">
                                                {' '}
                                                (opens in a new tab)
                                            </span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </section>
            )}

            {/* Always shown, so the column is never empty: a site photo and what to expect. */}
            <section
                aria-labelledby="contact-next"
                className="overflow-hidden rounded-3xl bg-primary-950 text-white"
            >
                {/* Short photo strip with the title on it, then a compact list. */}
                <div className="relative h-24">
                    <img
                        src={sideImage.src}
                        alt={sideImage.alt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-[center_30%]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-primary-950 via-primary-950/50 to-primary-950/10"
                    />
                    <h2
                        id="contact-next"
                        className="absolute bottom-3 left-6 text-base font-semibold tracking-tight sm:left-7"
                    >
                        What happens next
                    </h2>
                </div>
                <ol className="space-y-3 px-6 pt-3 pb-6 sm:px-7">
                    {nextSteps.map((step, index) => (
                        <li key={step} className="flex items-center gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-electric-500/15 text-xs font-semibold text-electric-300 tabular-nums ring-1 ring-electric-400/30">
                                {index + 1}
                            </span>
                            <p className="text-sm text-white/75">{step}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </aside>
    );
}
