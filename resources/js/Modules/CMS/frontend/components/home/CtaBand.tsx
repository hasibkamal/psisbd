import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Boxes,
    CircleCheck,
    Cog,
    Lightbulb,
    Mail,
    MapPin,
    MessageSquareText,
    Phone,
    Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement } from 'react';

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';

interface CtaBandProps {
    /** From the admin configuration; each contact option is hidden until it is set. */
    phone?: string | null;
    email?: string | null;
    address?: string | null;
}

interface Channel {
    label: string;
    value: string;
    href: string;
    icon: LucideIcon;
    newTab?: boolean;
}

const CONTACT_URL = '/contact';

/** What a first message should carry so engineers can answer without a round of questions. */
const MESSAGE_TIPS = [
    'Equipment make, model or part number',
    'Site location and the scope of work',
    'Drawings, photos or specifications, if you have them',
];

/** "How can we help?" — routes each visitor to the part of the site that answers their need. */
const HELP_ROUTES: {
    title: string;
    text: string;
    href: string;
    icon: LucideIcon;
}[] = [
    {
        title: 'Equipment & spare parts',
        text: 'Original electrical, instrumentation and automation equipment.',
        href: '/products',
        icon: Boxes,
    },
    {
        title: 'Engineering services',
        text: 'Installation, commissioning, automation and maintenance on site.',
        href: '/services',
        icon: Wrench,
    },
    {
        title: 'Consultations',
        text: 'Audits, feasibility studies and expert advice before you invest.',
        href: '/consultations',
        icon: Lightbulb,
    },
];

const CtaBand = ({ phone, email, address }: CtaBandProps) => {
    const [bandRef, bandVisible] = useRevealOnScroll();

    const channels = [
        phone && {
            label: 'Call us',
            value: phone,
            href: `tel:${phone.replace(/\s/g, '')}`,
            icon: Phone,
        },
        email && {
            label: 'Email us',
            value: email,
            href: `mailto:${email}`,
            icon: Mail,
        },
        address && {
            label: 'Visit us',
            value: address,
            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
            icon: MapPin,
            newTab: true,
        },
    ].filter(Boolean) as Channel[];

    return (
        <section
            aria-labelledby="connect-heading"
            className="bg-background px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28 xl:px-10"
        >
            <div
                ref={bandRef}
                className={`relative isolate mx-auto max-w-screen-2xl overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 p-3 text-white shadow-2xl shadow-primary-900/25 sm:p-4 ${revealClasses(bandVisible)}`}
            >
                {/* Decoration: blueprint grid, brand glows and a slow gear. */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] [mask-image:linear-gradient(to_right,black,transparent_60%)] bg-[size:44px_44px]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -top-32 -left-24 -z-10 h-80 w-80 rounded-full bg-electric-500/25 blur-[110px]"
                />
                <Cog
                    aria-hidden="true"
                    strokeWidth={0.6}
                    className="absolute -bottom-24 left-1/3 -z-10 h-80 w-80 text-white/5 motion-safe:animate-[spin_60s_linear_infinite]"
                />

                <div className="grid gap-3 sm:gap-4 lg:grid-cols-12">
                    {/* Left: invitation, direct channels and what to send */}
                    <div className="flex flex-col px-4 py-8 sm:px-8 sm:py-10 lg:col-span-5 lg:py-12 xl:px-10">
                        <span className="inline-flex items-center gap-2 self-start rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-electric-300 uppercase ring-1 ring-white/15">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-electric-400 opacity-75 motion-safe:animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-400" />
                            </span>
                            Connect with us
                        </span>
                        <h2
                            id="connect-heading"
                            className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
                        >
                            Let&rsquo;s talk about your plant
                        </h2>
                        <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
                            Tell us what you are working on and the right
                            engineer from our team will get back to you.
                        </p>

                        {channels.length > 0 && (
                            <ul className="mt-8 space-y-3">
                                {channels.map((channel) => (
                                    <li key={channel.label}>
                                        <a
                                            href={channel.href}
                                            {...(channel.newTab && {
                                                target: '_blank',
                                                rel: 'noopener noreferrer',
                                            })}
                                            className="group flex items-center gap-4 rounded-2xl bg-white/5 p-3 pr-4 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10 hover:ring-electric-400/40"
                                        >
                                            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-electric-300 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-primary-950">
                                                {createElement(channel.icon, {
                                                    className: 'h-5 w-5',
                                                })}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-xs font-medium tracking-wider text-white/50 uppercase">
                                                    {channel.label}
                                                </span>
                                                <span className="mt-0.5 block truncate font-semibold text-white">
                                                    {channel.value}
                                                </span>
                                            </span>
                                            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition-all duration-300 group-hover:rotate-45 group-hover:text-electric-300" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* What to send — fewer back-and-forth emails, faster answers. */}
                        <div className="mt-10 border-t border-white/10 pt-8 lg:mt-auto">
                            <p className="text-sm font-semibold text-white">
                                For the fastest answer, include:
                            </p>
                            <ul className="mt-4 space-y-3">
                                {MESSAGE_TIPS.map((tip) => (
                                    <li
                                        key={tip}
                                        className="flex items-start gap-3 text-sm leading-relaxed text-white/70"
                                    >
                                        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right: route by need */}
                    <div className="rounded-2xl bg-white p-5 text-gray-900 shadow-xl shadow-primary-950/30 sm:p-8 lg:col-span-7 xl:p-10">
                        <h3 className="text-lg font-semibold sm:text-xl">
                            How can we help?
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            Pick what you need and go straight to it.
                        </p>

                        <ul className="mt-6 divide-y divide-gray-100">
                            {HELP_ROUTES.map((route) => (
                                <li key={route.href}>
                                    <Link
                                        href={route.href}
                                        className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-4 transition-colors duration-300 hover:bg-primary/[0.04] sm:gap-5"
                                    >
                                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                                            {createElement(route.icon, {
                                                className: 'h-6 w-6',
                                                strokeWidth: 1.7,
                                            })}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block font-semibold transition-colors group-hover:text-primary">
                                                {route.title}
                                            </span>
                                            <span className="mt-0.5 block text-sm leading-relaxed text-gray-600">
                                                {route.text}
                                            </span>
                                        </span>
                                        <ArrowRight className="h-5 w-5 shrink-0 text-gray-300 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        {/* Anything else goes to the contact form. */}
                        <Link
                            href={CONTACT_URL}
                            className="group mt-6 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-electric-50 to-primary-50 p-5 ring-1 ring-electric-500/20 transition-shadow duration-300 hover:shadow-lg hover:shadow-electric-700/10 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <span className="flex items-center gap-3">
                                <MessageSquareText className="h-5 w-5 shrink-0 text-electric-600" />
                                <span className="text-sm font-medium text-gray-700">
                                    Something else? Send us a message.
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-primary-700 sm:self-auto">
                                Contact us
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CtaBand;
