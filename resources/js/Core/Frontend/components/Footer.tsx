import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUp,
    ArrowUpRight,
    Mail,
    MapPin,
    Phone,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useRef } from 'react';
import type { IconType } from 'react-icons';
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaPinterestP,
    FaWhatsapp,
    FaXTwitter,
    FaYoutube,
} from 'react-icons/fa6';

import { buildCategoryProductsUrl } from '@/Core/Frontend/utils/productLinks';

/** Shape of the `configuration` prop shared by `HandleInertiaRequests::share()`, sourced from the `configuration()` helper. */
interface ConfigurationPayload {
    configuration?: {
        name?: string | null;
        description?: string | null;
        logo?: string | null;
        email?: string | null;
        phone?: string | null;
        address?: string | null;
        copyright?: string | null;
        facebook?: string | null;
        youtube?: string | null;
        twitter?: string | null;
        instagram?: string | null;
        linkedin?: string | null;
        pinterest?: string | null;
    };
    categories?: {
        id: number;
        name: string;
        slug: string;
    }[];
    /** Up to 6 published services, featured first. */
    services?: {
        id: number;
        name: string;
        slug: string;
    }[];
}

const SERVICES_URL = '/services';

/** The shared payload carries up to 8 featured categories; the footer lists the first 6. */
const FOOTER_CATEGORY_LIMIT = 6;

const COMPANY_NAME = 'Power Strike Industrial Solution';
const DEFAULT_LOGO = '/images/Website.webp';
const DEFAULT_DESCRIPTION =
    'Electrical, instrumentation and automation equipment, with the engineers to install, commission and maintain it, for industrial and commercial facilities.';

const COMPANY_LINKS = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Products', href: '/products' },
    { name: 'Consultations', href: '/consultations' },
    { name: 'Contact us', href: '/contact' },
];

const CAPABILITIES = ['Supply', 'Service', 'Consultations', 'Installation'];

/** Ensures a stored social URL is absolute (admins may save `facebook.com/…`). */
/** Shared type settings for the two stacked wordmark layers (they must line up exactly). */
const WORDMARK_TEXT =
    'bg-clip-text text-center text-[clamp(2.75rem,12.2vw,12.25rem)] leading-[0.9] font-black tracking-tighter whitespace-nowrap text-transparent';

function externalUrl(value: string): string {
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="mb-6 text-sm font-semibold tracking-[0.12em] text-white uppercase">
            {children}
            <span
                aria-hidden="true"
                className="mt-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-electric-400 to-electric-400/0"
            />
        </h3>
    );
}

function FooterLink({
    href,
    children,
}: {
    href: string;
    children: React.ReactNode;
}) {
    return (
        <Link
            href={href}
            className="group inline-flex items-center gap-1.5 text-sm leading-snug text-white/70 transition-colors duration-200 hover:text-white"
        >
            <span className="relative">
                {children}
                <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-electric-400 transition-transform duration-300 group-hover:scale-x-100" />
            </span>
        </Link>
    );
}

export function Footer() {
    const { configuration } = usePage<{
        configuration?: ConfigurationPayload;
    }>().props;

    const site = configuration?.configuration;
    const categories = (configuration?.categories ?? []).slice(
        0,
        FOOTER_CATEGORY_LIMIT,
    );
    const services = configuration?.services ?? [];
    const companyName = site?.name || COMPANY_NAME;
    const logoSrc = site?.logo ? `/storage/${site.logo}` : DEFAULT_LOGO;
    // WhatsApp's click-to-chat link needs the number in international format, digits only.
    const whatsappNumber = (site?.phone ?? '').replace(/\D/g, '');
    const year = new Date().getFullYear();

    const contacts = [
        site?.phone && {
            label: 'Call us',
            value: site.phone,
            href: `tel:${site.phone.replace(/\s/g, '')}`,
            Icon: Phone,
        },
        site?.email && {
            label: 'Email us',
            value: site.email,
            href: `mailto:${site.email}`,
            Icon: Mail,
        },
        site?.address && {
            label: 'Visit us',
            value: site.address,
            href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`,
            Icon: MapPin,
        },
    ].filter(Boolean) as {
        label: string;
        value: string;
        href: string;
        Icon: LucideIcon;
    }[];

    const socials = [
        site?.linkedin && {
            label: 'LinkedIn',
            href: externalUrl(site.linkedin),
            Icon: FaLinkedinIn,
        },
        site?.facebook && {
            label: 'Facebook',
            href: externalUrl(site.facebook),
            Icon: FaFacebookF,
        },
        site?.youtube && {
            label: 'YouTube',
            href: externalUrl(site.youtube),
            Icon: FaYoutube,
        },
        site?.twitter && {
            label: 'X',
            href: externalUrl(site.twitter),
            Icon: FaXTwitter,
        },
        site?.instagram && {
            label: 'Instagram',
            href: externalUrl(site.instagram),
            Icon: FaInstagram,
        },
        site?.pinterest && {
            label: 'Pinterest',
            href: externalUrl(site.pinterest),
            Icon: FaPinterestP,
        },
        whatsappNumber && {
            label: 'WhatsApp',
            href: `https://wa.me/${whatsappNumber}`,
            Icon: FaWhatsapp,
        },
    ].filter(Boolean) as { label: string; href: string; Icon: IconType }[];

    const wordmarkRef = useRef<HTMLDivElement>(null);

    // Writes the cursor position to CSS variables (no re-render) for the wordmark spotlight.
    const trackWordmarkSpotlight = (
        event: React.PointerEvent<HTMLDivElement>,
    ) => {
        const el = wordmarkRef.current;

        if (!el || event.pointerType !== 'mouse') {
            return;
        }

        const rect = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
        el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    };

    const scrollToTop = () => {
        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    return (
        <footer className="relative isolate overflow-hidden bg-primary-950 text-white/60">
            {/* Background: deep navy, blueprint grid fading out, brand glows, live top edge. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary-950 via-primary-950 to-[#00081a]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.045)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_65%)] bg-[size:64px_64px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-48 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-electric-500/15 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/3 -left-48 -z-10 h-[28rem] w-[28rem] rounded-full bg-primary-500/20 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/70 to-transparent"
            />

            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                {/* ── 1. Contact rail ── */}
                <div className="pt-16 lg:pt-20">
                    {contacts.length > 0 ? (
                        <ul
                            className={`grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 ${contacts.length === 3 ? 'md:grid-cols-3' : contacts.length === 2 ? 'sm:grid-cols-2' : ''}`}
                        >
                            {contacts.map(({ label, value, href, Icon }) => (
                                <li key={label} className="bg-primary-950">
                                    <a
                                        href={href}
                                        target={
                                            label === 'Visit us'
                                                ? '_blank'
                                                : undefined
                                        }
                                        rel={
                                            label === 'Visit us'
                                                ? 'noopener noreferrer'
                                                : undefined
                                        }
                                        className="group flex h-full items-center gap-4 p-5 transition-colors duration-300 hover:bg-white/[0.04] sm:p-6"
                                    >
                                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric-500/10 text-electric-400 ring-1 ring-electric-400/25 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-primary-950">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-xs font-medium tracking-wider text-white/45 uppercase">
                                                {label}
                                            </span>
                                            <span className="mt-0.5 block text-sm font-semibold break-words text-white sm:text-base">
                                                {value}
                                            </span>
                                        </span>
                                        <ArrowUpRight className="h-5 w-5 shrink-0 text-white/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric-400" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                            <div className="flex items-center gap-4">
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric-500/10 text-electric-400 ring-1 ring-electric-400/25">
                                    <Zap className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-base font-semibold text-white sm:text-lg">
                                        Talk to an engineer
                                    </p>
                                    <p className="text-sm text-white/55">
                                        Send us your requirement and we&apos;ll
                                        come back with options and a quotation.
                                    </p>
                                </div>
                            </div>
                            <Link
                                href="/contact"
                                className="group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-electric-500 px-6 text-sm font-semibold text-primary-950 transition-colors hover:bg-electric-400"
                            >
                                Contact us
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                            </Link>
                        </div>
                    )}
                </div>

                {/* ── 2. Brand + link columns ── */}
                <div className="grid gap-y-14 py-16 lg:grid-cols-12 lg:gap-x-16 lg:py-20">
                    {/* Brand */}
                    <div className="lg:col-span-4 lg:max-w-sm">
                        <Link
                            href="/"
                            aria-label={`${companyName} — Home`}
                            className="inline-flex rounded-2xl bg-white px-5 py-3.5 shadow-xl ring-1 shadow-black/30 ring-white/20 transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            <img
                                src={logoSrc}
                                alt={companyName}
                                onError={(event) => {
                                    event.currentTarget.src = DEFAULT_LOGO;
                                }}
                                className="h-11 w-auto max-w-56 object-contain sm:h-12"
                            />
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-relaxed">
                            {site?.description || DEFAULT_DESCRIPTION}
                        </p>

                        <ul className="mt-6 flex flex-wrap gap-2">
                            {CAPABILITIES.map((capability) => (
                                <li
                                    key={capability}
                                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-white/70"
                                >
                                    {capability}
                                </li>
                            ))}
                        </ul>

                        {socials.length > 0 && (
                            <ul className="mt-7 flex flex-wrap gap-2.5">
                                {socials.map(({ label, href, Icon }) => (
                                    <li key={label}>
                                        <a
                                            href={href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={label}
                                            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-electric-400 hover:bg-electric-500 hover:text-primary-950"
                                        >
                                            <Icon className="h-4 w-4" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Link columns: Services · Categories · Company, equal widths on sm+.
                        On phones Services (long names) runs full width, the other two pair up. */}
                    <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-8 lg:gap-x-12">
                        {/* Services (published, featured first) */}
                        {services.length > 0 && (
                            <div className="col-span-2 min-w-0 sm:col-span-1">
                                <ColumnHeading>Services</ColumnHeading>
                                <ul className="space-y-3.5">
                                    {services.map((service) => (
                                        <li key={service.id}>
                                            <FooterLink href={SERVICES_URL}>
                                                {service.name}
                                            </FooterLink>
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href={SERVICES_URL}
                                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-400 transition-colors hover:text-electric-300"
                                >
                                    All services
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        )}

                        {/* Popular categories (the admin's featured categories) */}
                        {categories.length > 0 && (
                            <div className="min-w-0">
                                <ColumnHeading>
                                    Popular categories
                                </ColumnHeading>
                                <ul className="space-y-3.5">
                                    {categories.map((category) => (
                                        <li
                                            key={category.id}
                                            className="min-w-0"
                                        >
                                            <FooterLink
                                                href={buildCategoryProductsUrl({
                                                    categorySlug: category.slug,
                                                })}
                                            >
                                                {category.name}
                                            </FooterLink>
                                        </li>
                                    ))}
                                </ul>
                                <Link
                                    href="/products"
                                    className="group mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-400 transition-colors hover:text-electric-300"
                                >
                                    Browse all products
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        )}

                        {/* Company */}
                        <div className="min-w-0">
                            <ColumnHeading>Company</ColumnHeading>
                            <ul className="space-y-3.5">
                                {COMPANY_LINKS.map((link) => (
                                    <li key={link.name}>
                                        <FooterLink href={link.href}>
                                            {link.name}
                                        </FooterLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── 3. Wordmark — a recessive brand signature (decorative tier, below the content in
                 the hierarchy). On mouse devices a soft teal spotlight follows the cursor. ── */}
            <div
                aria-hidden="true"
                className="mx-auto max-w-screen-2xl px-4 pb-4 select-none sm:px-6 sm:pb-6 lg:px-8 xl:px-10"
            >
                <div
                    ref={wordmarkRef}
                    onPointerMove={trackWordmarkSpotlight}
                    className="group/wordmark relative overflow-hidden"
                >
                    <p
                        className={`${WORDMARK_TEXT} bg-linear-to-b from-white/[0.14] to-white/[0.03]`}
                    >
                        POWER STRIKE
                    </p>
                    <p
                        className={`${WORDMARK_TEXT} pointer-events-none absolute inset-0 bg-linear-to-b from-electric-300/80 via-electric-400/45 to-white/10 [mask-image:radial-gradient(260px_circle_at_var(--spot-x,50%)_var(--spot-y,50%),#000,transparent)] opacity-0 transition-opacity duration-500 group-hover/wordmark:opacity-100 motion-reduce:hidden`}
                    >
                        POWER STRIKE
                    </p>
                </div>
            </div>

            {/* ── 4. Base bar ── */}
            <div className="border-t border-white/10 bg-black/25">
                <div className="mx-auto flex max-w-screen-2xl flex-col-reverse items-center gap-4 px-4 py-6 text-center sm:flex-row sm:justify-between sm:px-6 sm:text-left lg:px-8 xl:px-10">
                    <p className="text-xs leading-relaxed text-white/45">
                        {site?.copyright ||
                            `© ${year} ${companyName}. All rights reserved.`}
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="group inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-wider text-white/60 uppercase transition-colors hover:text-white"
                    >
                        Back to top
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-electric-400 group-hover:bg-electric-500 group-hover:text-primary-950">
                            <ArrowUp className="h-4 w-4" />
                        </span>
                    </button>
                </div>
            </div>
        </footer>
    );
}
