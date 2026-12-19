import { ArrowDown, ArrowUpRight } from 'lucide-react';

import ContactUsCopyButton from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsCopyButton';
import { contactGradientButtonClass } from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsGradient';
import type { ContactUs } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsHeroProps = Pick<ContactUs, 'siteName' | 'channels'>;

/**
 * Split hero: the invitation on white, lit by brand-gradient ribbons from the corner, beside a
 * charcoal gradient "direct lines" panel with the configured email and phone.
 */
export default function ContactUsHero({
    siteName,
    channels,
}: ContactUsHeroProps) {
    return (
        <section
            aria-labelledby="contact-hero"
            className="mt-4 grid grid-cols-1 overflow-hidden rounded-sm border border-gray-200 bg-white sm:mt-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]"
        >
            <div className="relative isolate flex min-w-0 flex-col justify-center overflow-hidden px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
                {/* Gradient ribbons sweeping in from the lower right, faded toward the copy */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_left,black_15%,transparent_75%)]"
                >
                    <div className="absolute -right-10 -bottom-40 h-[160%] w-72 rotate-32 sm:right-0 sm:w-96">
                        <span className="absolute inset-y-0 left-0 w-20 bg-linear-to-b from-transparent via-primary to-electric-600 opacity-80 blur-2xl" />
                        <span className="absolute inset-y-0 left-24 w-8 bg-linear-to-b from-transparent via-electric-400 to-electric-300 opacity-70 blur-lg" />
                        <span className="absolute inset-y-0 left-36 w-24 bg-linear-to-b from-transparent via-primary-300 to-primary opacity-70 blur-3xl" />
                    </div>
                </div>

                <h1
                    id="contact-hero"
                    className="max-w-2xl text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl lg:text-4xl"
                >
                    Get in touch with{' '}
                    <span className="bg-linear-to-r from-primary-700 to-electric-600 bg-clip-text text-transparent">
                        {siteName}
                    </span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-600 sm:mt-4 sm:text-base">
                    Whether you’re sourcing parts for a project, following up on
                    an order or want to sell on {siteName}, reach our team
                    directly or send us a message.
                </p>
                <a
                    href="#contact-form"
                    className={`group mt-7 h-11 w-full px-5 text-sm sm:w-fit ${contactGradientButtonClass}`}
                >
                    Send a message
                    <ArrowDown className="size-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
            </div>

            {channels.length > 0 && (
                <div className="relative isolate min-w-0 overflow-hidden bg-linear-to-br from-gray-900 via-gray-950 to-gray-950 px-5 py-8 sm:px-10 sm:py-10 lg:px-10 lg:py-12">
                    {/* Warm glows and a gradient hairline give the dark panel depth */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10"
                    >
                        <div className="absolute -top-24 -right-20 size-72 rounded-full bg-primary/30 blur-3xl" />
                        <div className="absolute -bottom-28 -left-16 size-64 rounded-full bg-electric-600/20 blur-3xl" />
                        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent" />
                    </div>

                    <p className="bg-linear-to-r from-primary to-primary-300 bg-clip-text font-mono text-[11px] tracking-wider text-transparent uppercase">
                        Direct lines
                    </p>
                    <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
                        {channels.map(
                            ({ id, label, value, href, actionLabel, Icon }) => (
                                <li key={id} className="flex gap-4 py-5">
                                    <Icon
                                        aria-hidden="true"
                                        strokeWidth={1.75}
                                        className="size-6 shrink-0 text-primary"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="font-mono text-[11px] tracking-wider text-gray-400 uppercase">
                                            {label}
                                        </p>
                                        <p className="mt-1 text-base font-semibold wrap-anywhere text-white select-all sm:text-lg">
                                            {value}
                                        </p>
                                        <div className="mt-3 flex flex-wrap gap-2">
                                            <a
                                                href={href}
                                                className={`h-9 gap-1.5 px-3 text-xs focus-visible:ring-offset-gray-950 ${contactGradientButtonClass}`}
                                            >
                                                {actionLabel}
                                                <ArrowUpRight className="size-3.5" />
                                            </a>
                                            <ContactUsCopyButton
                                                value={value}
                                                label={label}
                                            />
                                        </div>
                                    </div>
                                </li>
                            ),
                        )}
                    </ul>
                </div>
            )}
        </section>
    );
}
