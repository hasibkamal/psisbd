import {
    Dialog,
    DialogPanel,
    DialogTitle,
    Transition,
    TransitionChild,
} from '@headlessui/react';
import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    ChevronDown,
    Mail,
    Phone,
    X,
} from 'lucide-react';
import { Fragment, useState } from 'react';

import { isNavItemActive, mainNavItems } from '@/Core/Frontend/navigation';
import type { Category as CategoryType } from '@/Core/Frontend/types';
import { cn } from '@/Core/Frontend/utils/cn';
import { buildCategoryProductsUrl } from '@/Core/Frontend/utils/productLinks';

interface PagesDrawerProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    categories?: CategoryType[];
    categoryError?: string | null;
}

interface SiteConfiguration {
    phone?: string | null;
    email?: string | null;
}

const CATEGORY_LIMIT = 8;
const DEFAULT_LOGO = '/images/Website.webp';

/** Menu drawer for phones and tablets (below lg); slides in from the right. */
const PagesDrawer: React.FC<PagesDrawerProps> = ({
    open,
    setOpen,
    categories,
    categoryError,
}) => {
    const { props, url } = usePage<{
        configuration?: { configuration?: SiteConfiguration };
    }>();
    const site = props.configuration?.configuration;
    const [categoriesOpen, setCategoriesOpen] = useState(false);
    const close = () => setOpen(false);

    const topCats = (categories ?? []).slice(0, CATEGORY_LIMIT);
    const hasMore = (categories ?? []).length > CATEGORY_LIMIT;

    return (
        <Transition show={open} as={Fragment}>
            <Dialog
                as="div"
                className="relative z-50 lg:hidden"
                onClose={setOpen}
            >
                {/* Backdrop */}
                <TransitionChild
                    as={Fragment}
                    enter="transition-opacity ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="transition-opacity ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-primary-950/50 backdrop-blur-sm" />
                </TransitionChild>

                <div className="fixed inset-0 z-50 flex justify-end">
                    <TransitionChild
                        as={Fragment}
                        enter="transition ease-out duration-300 transform"
                        enterFrom="translate-x-full"
                        enterTo="translate-x-0"
                        leave="transition ease-in duration-200 transform"
                        leaveFrom="translate-x-0"
                        leaveTo="translate-x-full"
                    >
                        <DialogPanel className="relative flex h-full w-[min(24rem,88vw)] flex-col bg-white shadow-2xl">
                            {/* Header */}
                            <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-100 px-5">
                                <DialogTitle className="sr-only">
                                    Menu
                                </DialogTitle>
                                <Link
                                    href="/"
                                    onClick={close}
                                    aria-label="Home"
                                >
                                    <img
                                        src={DEFAULT_LOGO}
                                        alt="Power Strike Industrial Solution"
                                        className="h-9 w-auto"
                                    />
                                </Link>
                                <button
                                    type="button"
                                    aria-label="Close menu"
                                    onClick={close}
                                    className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-gray-200 text-gray-600 transition-colors hover:border-primary/40 hover:text-primary"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto overscroll-contain">
                                {/* Main menu — items cascade in as the panel opens. */}
                                <nav aria-label="Main" className="px-3 pt-4">
                                    {mainNavItems.map((item, index) => {
                                        const active = isNavItemActive(
                                            item.href,
                                            url,
                                        );

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={close}
                                                aria-current={
                                                    active ? 'page' : undefined
                                                }
                                                style={{
                                                    animationDelay: `${80 + index * 45}ms`,
                                                }}
                                                className={cn(
                                                    'group flex min-h-13 animate-in items-center gap-4 rounded-xl px-3 transition-colors duration-500 fill-mode-both fade-in slide-in-from-right-4',
                                                    active
                                                        ? 'bg-primary/[0.06] text-primary'
                                                        : 'text-gray-800 hover:bg-gray-50',
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        'w-6 text-xs font-semibold tabular-nums',
                                                        active
                                                            ? 'text-electric-600'
                                                            : 'text-gray-300',
                                                    )}
                                                >
                                                    {String(index + 1).padStart(
                                                        2,
                                                        '0',
                                                    )}
                                                </span>
                                                <span className="flex-1 text-base font-semibold">
                                                    {item.name}
                                                </span>
                                                <ArrowUpRight
                                                    className={cn(
                                                        'h-4 w-4 shrink-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5',
                                                        active
                                                            ? 'text-primary'
                                                            : 'text-gray-300 group-hover:text-primary',
                                                    )}
                                                />
                                            </Link>
                                        );
                                    })}
                                </nav>

                                {/* Product categories */}
                                {(topCats.length > 0 || categoryError) && (
                                    <div className="mx-5 mt-4 border-t border-gray-100 pt-4 pb-4">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCategoriesOpen(
                                                    (prev) => !prev,
                                                )
                                            }
                                            aria-expanded={categoriesOpen}
                                            className="flex min-h-11 w-full cursor-pointer items-center justify-between text-left"
                                        >
                                            <span className="text-xs font-semibold tracking-[0.14em] text-gray-500 uppercase">
                                                Product categories
                                            </span>
                                            <ChevronDown
                                                className={cn(
                                                    'h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200',
                                                    categoriesOpen &&
                                                        'rotate-180',
                                                )}
                                            />
                                        </button>

                                        {categoriesOpen &&
                                            (categoryError ? (
                                                <p className="mt-2 text-xs text-red-500">
                                                    {categoryError}
                                                </p>
                                            ) : (
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {topCats.map((cat) => (
                                                        <Link
                                                            key={
                                                                cat.id ??
                                                                cat.slug
                                                            }
                                                            href={buildCategoryProductsUrl(
                                                                {
                                                                    categorySlug:
                                                                        cat.slug,
                                                                },
                                                            )}
                                                            onClick={close}
                                                            className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-colors hover:border-primary/40 hover:text-primary"
                                                        >
                                                            {cat.name}
                                                        </Link>
                                                    ))}
                                                    {hasMore && (
                                                        <Link
                                                            href="/products"
                                                            onClick={close}
                                                            className="rounded-full bg-primary/[0.06] px-3 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                                                        >
                                                            View all
                                                        </Link>
                                                    )}
                                                </div>
                                            ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer: quote + direct contact */}
                            <div className="shrink-0 border-t border-gray-100 bg-gray-50/70 p-5">
                                <Link
                                    href="/contact"
                                    onClick={close}
                                    className="group flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-white shadow-md shadow-primary/20 transition-colors hover:bg-primary-700"
                                >
                                    Get a Quote
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                                </Link>

                                {(site?.phone || site?.email) && (
                                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                                        {site?.phone && (
                                            <a
                                                href={`tel:${site.phone.replace(/\s/g, '')}`}
                                                className="flex items-center gap-2.5 transition-colors hover:text-primary"
                                            >
                                                <Phone className="h-4 w-4 text-electric-600" />
                                                {site.phone}
                                            </a>
                                        )}
                                        {site?.email && (
                                            <a
                                                href={`mailto:${site.email}`}
                                                className="flex items-center gap-2.5 break-all transition-colors hover:text-primary"
                                            >
                                                <Mail className="h-4 w-4 shrink-0 text-electric-600" />
                                                {site.email}
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </DialogPanel>
                    </TransitionChild>
                </div>
            </Dialog>
        </Transition>
    );
};

export default PagesDrawer;
