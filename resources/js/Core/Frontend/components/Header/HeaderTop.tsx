import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, Mail, Menu, Phone, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import HeaderBottom from '@/Core/Frontend/components/Header/HeaderBottom';
import ImageWithFallback from '@/Core/Frontend/components/ImageWithFallback';
import PagesDrawer from '@/Core/Frontend/components/PagesDrawer';
import { getShowingCategory } from '@/Core/Frontend/services/CategoryService';
import type { Category } from '@/Core/Frontend/types';
import { cn } from '@/Core/Frontend/utils/cn';

const DEFAULT_LOGO = '/images/Website.webp';

/** Scroll distance after which the header bar gains its shadow. */
const COMPACT_AFTER = 24;

interface SiteConfiguration {
    logo?: string | null;
    phone?: string | null;
    email?: string | null;
}

export function HeaderTop() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [categoryError, setCategoryError] = useState<string | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const progressRef = useRef<HTMLSpanElement>(null);
    const { configuration } = usePage<{
        configuration?: { configuration?: SiteConfiguration };
    }>().props;

    const site = configuration?.configuration;

    useEffect(() => {
        getShowingCategory().then((catResult) => {
            setCategories(catResult.categories);
            setCategoryError(catResult.error);
        });
    }, []);

    // Shadow state + the scroll-progress line under the bar. The line is
    // written straight to the DOM so scrolling doesn't re-render the header.
    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            const { scrollY, innerHeight } = window;
            const scrollable =
                document.documentElement.scrollHeight - innerHeight;

            setScrolled(scrollY > COMPACT_AFTER);

            if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0})`;
            }
        };

        const onScroll = () => {
            if (!frame) {
                frame = requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    // Until a logo is uploaded in the admin configuration, show the bundled brand logo.
    const logoSrc = site?.logo ? `/storage/${site.logo}` : DEFAULT_LOGO;

    return (
        <>
            {/* ── Contact strip (desktop) — scrolls away; only the bar below sticks.
                Nothing here changes height on scroll, so scroll anchoring can't make it jitter. ── */}
            <div className="hidden bg-primary-950 text-white/70 lg:block">
                <div className="mx-auto flex h-10 max-w-screen-2xl items-center justify-between gap-6 px-8 text-xs xl:px-10">
                    <p className="flex items-center gap-2 tracking-wide">
                        <Zap className="h-3.5 w-3.5 fill-electric-400/30 text-electric-400" />
                        Supply · Service · Consultations · Installation
                    </p>

                    <div className="flex items-center gap-6">
                        {site?.phone && (
                            <a
                                href={`tel:${site.phone.replace(/\s/g, '')}`}
                                className="flex items-center gap-1.5 transition-colors hover:text-white"
                            >
                                <Phone className="h-3.5 w-3.5 text-electric-400" />
                                {site.phone}
                            </a>
                        )}
                        {site?.email && (
                            <a
                                href={`mailto:${site.email}`}
                                className="flex items-center gap-1.5 transition-colors hover:text-white"
                            >
                                <Mail className="h-3.5 w-3.5 text-electric-400" />
                                {site.email}
                            </a>
                        )}
                        {!site?.phone && !site?.email && (
                            <Link
                                href="/contact"
                                className="flex items-center gap-1.5 transition-colors hover:text-white"
                            >
                                Talk to an engineer
                                <ArrowRight className="h-3.5 w-3.5 text-electric-400" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Main bar ── */}
            <header
                className={cn(
                    'sticky top-0 z-40 w-full border-b bg-white/90 backdrop-blur-md transition-shadow duration-300 supports-backdrop-filter:bg-white/80',
                    scrolled
                        ? 'border-gray-200/80 shadow-lg shadow-primary-950/[0.06]'
                        : 'border-gray-200/60',
                )}
            >
                <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-20 lg:gap-8 lg:px-8 xl:px-10">
                    {/* Logo */}
                    <Link
                        href="/"
                        aria-label="Power Strike Industrial Solution — Home"
                        className="flex shrink-0 items-center"
                    >
                        <ImageWithFallback
                            className="h-10 w-auto max-w-36 object-contain group-hover:scale-100 sm:max-w-40 lg:h-12 lg:max-w-48"
                            src={logoSrc}
                            fallback={DEFAULT_LOGO}
                            alt="Power Strike Industrial Solution"
                        />
                    </Link>

                    {/* Desktop menu */}
                    <HeaderBottom />

                    {/* Actions */}
                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <Link
                            href="/contact"
                            className="group hidden min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white shadow-md shadow-primary/20 transition-all duration-300 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary/30 sm:inline-flex"
                        >
                            Get a Quote
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                        </Link>

                        <button
                            type="button"
                            aria-label="Open menu"
                            aria-expanded={drawerOpen}
                            onClick={() => setDrawerOpen(true)}
                            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-primary-950 text-white transition-colors hover:bg-primary-800 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none lg:hidden"
                        >
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* Scroll progress — a live "power line" along the bar's lower edge. */}
                <span
                    ref={progressRef}
                    aria-hidden="true"
                    style={{ transform: 'scaleX(0)' }}
                    className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-gradient-to-r from-primary via-primary-400 to-electric-400"
                />
            </header>

            {/* Menu drawer (below lg) */}
            <PagesDrawer
                open={drawerOpen}
                setOpen={setDrawerOpen}
                categories={categories}
                categoryError={categoryError}
            />
        </>
    );
}
