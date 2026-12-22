import { Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';
import { createElement } from 'react';

import type { ContactUs } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsHeroProps = Pick<ContactUs, 'channels' | 'heroImage'>;

/**
 * Compact navy header: a plain "Contact us" title and one-tap Call / Email buttons, so the
 * fastest routes are visible before any scrolling. On desktop a site photo fills the right side.
 */
export default function ContactUsHero({
    channels,
    heroImage,
}: ContactUsHeroProps) {
    return (
        <section className="relative isolate overflow-hidden bg-primary-950 text-white">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_95%)] bg-[size:56px_56px]"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-40 left-1/4 -z-20 h-96 w-96 rounded-full bg-primary-500/25 blur-[120px]"
            />

            {/* Desktop photo, faded into the navy so the text side stays calm. */}
            <div
                aria-hidden="true"
                className="absolute inset-y-0 right-0 -z-10 hidden w-1/2 lg:block"
            >
                <img
                    src={heroImage.src}
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/60 to-primary-950/10" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 to-transparent" />
            </div>

            <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-12 sm:px-6 sm:pb-14 lg:px-8 lg:pt-10 lg:pb-20 xl:px-10">
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-sm text-white/60"
                >
                    <Link
                        href="/"
                        className="transition-colors hover:text-white"
                    >
                        Home
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <span aria-current="page" className="text-white">
                        Contact us
                    </span>
                </nav>

                <div className="mt-8 max-w-xl lg:mt-12">
                    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Contact us
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-pretty text-white/75 sm:text-lg">
                        Talk to an engineer about equipment and spare parts, a
                        project on site or expert advice.
                    </p>

                    {channels.length > 0 && (
                        <ul className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            {channels.map((channel, index) => (
                                <li key={channel.id}>
                                    <a
                                        href={channel.href}
                                        className={`group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold transition-colors duration-300 sm:w-auto sm:text-base ${
                                            index === 0
                                                ? 'bg-electric-500 text-primary-950 shadow-lg shadow-electric-500/25 hover:bg-electric-400'
                                                : 'border border-white/20 bg-white/5 text-white backdrop-blur hover:border-white/40 hover:bg-white/10'
                                        }`}
                                    >
                                        {createElement(channel.Icon, {
                                            className: 'h-4 w-4 shrink-0',
                                        })}
                                        <span className="sr-only">
                                            {channel.label}:{' '}
                                        </span>
                                        <span className="wrap-anywhere">
                                            {channel.value}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </section>
    );
}
