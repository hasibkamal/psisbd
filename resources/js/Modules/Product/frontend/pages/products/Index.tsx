import {
    Dialog,
    DialogPanel,
    DialogTitle,
    Transition,
    TransitionChild,
} from '@headlessui/react';
import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpDown,
    ChevronLeft,
    ChevronRight,
    LayoutGrid,
    List,
    PackageSearch,
    Search,
    SlidersHorizontal,
    X,
} from 'lucide-react';
import { Fragment, useMemo, useState } from 'react';

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/Core/Frontend/components/select';
import ProductCard from '@/Modules/Product/frontend/components/products/ProductCard';
import ProductListFilters from '@/Modules/Product/frontend/components/products/ProductListFilters';
import { useProductFilters } from '@/Modules/Product/frontend/composables/products/useProductFilters';
import type {
    ProductCategory,
    ProductFilters,
    ProductPaginated,
} from '@/Modules/Product/frontend/types/products/product';

interface ProductsIndexProps {
    products: ProductPaginated;
    filters: ProductFilters;
    categories: ProductCategory[];
    [key: string]: unknown;
}

type ViewMode = 'grid' | 'list';

const VIEW_STORAGE_KEY = 'psis.products.view';
const CONTACT_URL = '/contact';

const sortOptions: {
    value: string;
    label: string;
    sortBy: string;
    sortDirection: 'asc' | 'desc';
}[] = [
    {
        value: 'created_at:desc',
        label: 'Newest first',
        sortBy: 'created_at',
        sortDirection: 'desc',
    },
    {
        value: 'name:asc',
        label: 'Name: A to Z',
        sortBy: 'name',
        sortDirection: 'asc',
    },
];

/** Remembers the visitor's grid/list choice between visits. */
function readViewMode(): ViewMode {
    try {
        return window.localStorage.getItem(VIEW_STORAGE_KEY) === 'list'
            ? 'list'
            : 'grid';
    } catch {
        return 'grid';
    }
}

/** Laravel paginator labels carry HTML entities ("&laquo; Previous"). */
function isPrevious(label: string): boolean {
    return label.includes('&laquo;') || /previous/i.test(label);
}

function isNext(label: string): boolean {
    return label.includes('&raquo;') || /next/i.test(label);
}

export default function ProductsIndex() {
    const { products, filters, categories } =
        usePage<ProductsIndexProps>().props;

    const { setSearch, submitSearch, setFilter, setSort, clearFilters } =
        useProductFilters({ filters });

    const [query, setQuery] = useState(filters.search ?? '');
    const [view, setView] = useState<ViewMode>(readViewMode);
    const [sheetOpen, setSheetOpen] = useState(false);

    const activeCategory = useMemo(
        () =>
            categories.find((category) => category.slug === filters.category) ??
            null,
        [categories, filters.category],
    );

    const catalogueTotal = useMemo(
        () =>
            categories.reduce(
                (sum, category) => sum + (category.products_count ?? 0),
                0,
            ),
        [categories],
    );

    // The default listing order has no option of its own; the trigger then shows the "Sort by" placeholder.
    const sortValue = `${filters.sort_by ?? 'sort_order'}:${filters.sort_direction ?? 'asc'}`;
    const currentSort = sortOptions.some((o) => o.value === sortValue)
        ? sortValue
        : '';
    const hasFilters = Boolean(filters.search || filters.category);

    const changeView = (mode: ViewMode) => {
        setView(mode);

        try {
            window.localStorage.setItem(VIEW_STORAGE_KEY, mode);
        } catch {
            // Storage blocked (private mode); the choice just isn't remembered.
        }
    };

    const selectCategory = (slug: string) => {
        setFilter('category', slug);
        setSheetOpen(false);
    };

    const clearSearch = () => {
        setQuery('');
        submitSearch('');
    };

    const clearAll = () => {
        setQuery('');
        clearFilters();
    };

    return (
        <>
            <Head title={activeCategory ? activeCategory.name : 'Products'} />

            <div className="bg-background">
                {/* ── Header: title + search-first entry ── */}
                <section className="relative isolate overflow-hidden bg-primary-950 text-white">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_90%)] bg-[size:56px_56px]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -top-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-electric-500/20 blur-[130px]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -bottom-48 -left-24 -z-10 h-96 w-96 rounded-full bg-primary-500/25 blur-[120px]"
                    />

                    <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-12 sm:px-6 sm:pb-16 lg:px-8 lg:pt-10 lg:pb-20 xl:px-10">
                        <nav
                            aria-label="Breadcrumb"
                            className="flex flex-wrap items-center gap-1.5 text-sm text-white/60"
                        >
                            <Link
                                href="/"
                                className="transition-colors hover:text-white"
                            >
                                Home
                            </Link>
                            <ChevronRight className="h-3.5 w-3.5" />
                            {activeCategory ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => selectCategory('')}
                                        className="cursor-pointer transition-colors hover:text-white"
                                    >
                                        Products
                                    </button>
                                    <ChevronRight className="h-3.5 w-3.5" />
                                    <span className="text-white">
                                        {activeCategory.name}
                                    </span>
                                </>
                            ) : (
                                <span className="text-white">Products</span>
                            )}
                        </nav>

                        <div className="mt-8 max-w-3xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wider text-electric-300 uppercase ring-1 ring-white/15">
                                Product catalogue
                            </span>
                            <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                                {activeCategory
                                    ? activeCategory.name
                                    : 'Industrial equipment & spare parts'}
                            </h1>
                            <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
                                Original electrical, instrumentation and
                                automation equipment from internationally
                                recognised brands.
                            </p>
                        </div>

                        <form
                            role="search"
                            onSubmit={(event) => {
                                event.preventDefault();
                                submitSearch(query);
                            }}
                            className="mt-8 flex max-w-3xl items-center gap-2 rounded-2xl bg-white p-2 shadow-2xl ring-1 shadow-primary-950/40 ring-white/20"
                        >
                            <Search className="ml-3 h-5 w-5 shrink-0 text-gray-400" />
                            <input
                                type="search"
                                value={query}
                                onChange={(event) => {
                                    setQuery(event.target.value);
                                    setSearch(event.target.value);
                                }}
                                placeholder="Search by product, model or part number"
                                aria-label="Search products"
                                className="h-11 min-w-0 flex-1 bg-transparent text-base text-gray-900 outline-none placeholder:text-gray-400 [&::-webkit-search-cancel-button]:hidden"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={clearSearch}
                                    aria-label="Clear search"
                                    className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                            <button
                                type="submit"
                                className="hidden h-11 shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 sm:inline-flex"
                            >
                                Search
                            </button>
                        </form>

                        <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/60">
                            <div className="flex items-baseline gap-1.5">
                                <dt className="sr-only">Products</dt>
                                <dd className="font-semibold text-white tabular-nums">
                                    {catalogueTotal || products.total}
                                </dd>
                                products
                            </div>
                            <div className="flex items-baseline gap-1.5">
                                <dt className="sr-only">Categories</dt>
                                <dd className="font-semibold text-white tabular-nums">
                                    {categories.length}
                                </dd>
                                categories
                            </div>
                        </dl>
                    </div>
                </section>

                {/* ── Catalogue ── */}
                <div className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14 xl:px-10">
                    <div className="lg:grid lg:grid-cols-[17.5rem_minmax(0,1fr)] lg:gap-8 xl:gap-10">
                        {/* Category navigator (desktop) */}
                        <aside className="hidden lg:block">
                            <div className="sticky top-28 flex max-h-[calc(100vh-8.5rem)] flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200/80">
                                <ProductListFilters
                                    categories={categories}
                                    activeCategory={filters.category}
                                    onSelect={selectCategory}
                                />
                            </div>
                        </aside>

                        <div className="min-w-0">
                            {/* Toolbar */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-sm text-gray-600">
                                    {products.total > 0 ? (
                                        <>
                                            Showing{' '}
                                            <span className="font-semibold text-gray-900 tabular-nums">
                                                {products.from}–{products.to}
                                            </span>{' '}
                                            of{' '}
                                            <span className="font-semibold text-gray-900 tabular-nums">
                                                {products.total}
                                            </span>{' '}
                                            products
                                        </>
                                    ) : (
                                        'No products found'
                                    )}
                                </p>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setSheetOpen(true)}
                                        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-white px-3.5 text-sm font-semibold text-gray-700 ring-1 ring-gray-200 transition-colors hover:text-primary hover:ring-primary/30 lg:hidden"
                                    >
                                        <SlidersHorizontal className="h-4 w-4" />
                                        Categories
                                        {filters.category && (
                                            <span className="h-2 w-2 rounded-full bg-electric-500" />
                                        )}
                                    </button>

                                    <Select
                                        value={currentSort}
                                        onValueChange={(value) => {
                                            const option = sortOptions.find(
                                                (o) => o.value === value,
                                            );

                                            if (option) {
                                                setSort(
                                                    option.sortBy,
                                                    option.sortDirection,
                                                );
                                            }
                                        }}
                                    >
                                        <SelectTrigger
                                            aria-label="Sort products"
                                            className="h-10! cursor-pointer rounded-xl border-0 bg-white text-sm font-medium ring-1 ring-gray-200"
                                        >
                                            <ArrowUpDown className="h-4 w-4 text-gray-500" />
                                            <SelectValue placeholder="Sort by" />
                                        </SelectTrigger>
                                        <SelectContent align="end">
                                            {sortOptions.map((option) => (
                                                <SelectItem
                                                    key={option.value}
                                                    value={option.value}
                                                    className="cursor-pointer"
                                                >
                                                    {option.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>

                                    <div
                                        role="group"
                                        aria-label="Layout"
                                        className="flex h-10 items-center rounded-xl bg-white p-1 ring-1 ring-gray-200"
                                    >
                                        {(
                                            [
                                                [
                                                    'grid',
                                                    LayoutGrid,
                                                    'Grid view',
                                                ],
                                                ['list', List, 'List view'],
                                            ] as const
                                        ).map(([mode, Icon, label]) => (
                                            <button
                                                key={mode}
                                                type="button"
                                                onClick={() => changeView(mode)}
                                                aria-label={label}
                                                aria-pressed={view === mode}
                                                className={`grid h-8 w-8 cursor-pointer place-items-center rounded-lg transition-colors ${
                                                    view === mode
                                                        ? 'bg-primary text-white'
                                                        : 'text-gray-500 hover:text-primary'
                                                }`}
                                            >
                                                <Icon className="h-4 w-4" />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Active filter chips */}
                            {hasFilters && (
                                <div className="mt-4 flex flex-wrap items-center gap-2">
                                    {activeCategory && (
                                        <button
                                            type="button"
                                            onClick={() => selectCategory('')}
                                            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary/10 py-1.5 pr-2 pl-3 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
                                        >
                                            {activeCategory.name}
                                            <X className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                                            <span className="sr-only">
                                                Remove category filter
                                            </span>
                                        </button>
                                    )}
                                    {filters.search && (
                                        <button
                                            type="button"
                                            onClick={clearSearch}
                                            className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary/10 py-1.5 pr-2 pl-3 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
                                        >
                                            &ldquo;{filters.search}&rdquo;
                                            <X className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                                            <span className="sr-only">
                                                Remove search
                                            </span>
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={clearAll}
                                        className="cursor-pointer px-2 text-sm font-semibold text-gray-500 underline-offset-4 transition-colors hover:text-primary hover:underline"
                                    >
                                        Clear all
                                    </button>
                                </div>
                            )}

                            {/* Results */}
                            {products.data.length === 0 ? (
                                <div className="mt-6 flex flex-col items-center rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-gray-200/80">
                                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-primary/8 text-primary">
                                        <PackageSearch
                                            className="h-8 w-8"
                                            strokeWidth={1.6}
                                        />
                                    </span>
                                    <h2 className="mt-5 text-xl font-semibold text-gray-900">
                                        No products match your search
                                    </h2>
                                    <p className="mt-2 max-w-md text-sm leading-relaxed text-gray-600">
                                        Try another keyword or category. If you
                                        need a specific part, send us the make
                                        and model and our team will help you
                                        source it.
                                    </p>
                                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                                        {hasFilters && (
                                            <button
                                                type="button"
                                                onClick={clearAll}
                                                className="inline-flex h-11 cursor-pointer items-center rounded-full px-5 text-sm font-semibold text-primary ring-1 ring-primary/20 transition-colors hover:bg-primary/5"
                                            >
                                                Clear filters
                                            </button>
                                        )}
                                        <Link
                                            href={CONTACT_URL}
                                            className="group inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                                        >
                                            Contact us
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            ) : view === 'grid' ? (
                                <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-3 2xl:grid-cols-4">
                                    {products.data.map((product) => (
                                        <li key={product.id}>
                                            <ProductCard product={product} />
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <ul className="mt-6 space-y-3">
                                    {products.data.map((product) => (
                                        <li key={product.id}>
                                            <ProductCard
                                                product={product}
                                                variant="list"
                                            />
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {/* Pagination */}
                            {products.last_page > 1 && (
                                <nav
                                    aria-label="Pagination"
                                    className="mt-10 flex flex-wrap items-center justify-center gap-1.5"
                                >
                                    {products.links.map((link, index) => {
                                        const prev = isPrevious(link.label);
                                        const next = isNext(link.label);
                                        const content = prev ? (
                                            <>
                                                <ChevronLeft className="h-4 w-4" />
                                                <span className="hidden sm:inline">
                                                    Previous
                                                </span>
                                            </>
                                        ) : next ? (
                                            <>
                                                <span className="hidden sm:inline">
                                                    Next
                                                </span>
                                                <ChevronRight className="h-4 w-4" />
                                            </>
                                        ) : (
                                            link.label
                                        );
                                        const base = `inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-xl px-3 text-sm font-semibold tabular-nums ${prev || next ? 'sm:px-4' : ''}`;

                                        if (!link.url) {
                                            return (
                                                <span
                                                    key={index}
                                                    aria-disabled="true"
                                                    className={`${base} text-gray-300`}
                                                >
                                                    {content}
                                                </span>
                                            );
                                        }

                                        return (
                                            <Link
                                                key={index}
                                                href={link.url}
                                                preserveScroll={false}
                                                aria-current={
                                                    link.active
                                                        ? 'page'
                                                        : undefined
                                                }
                                                aria-label={
                                                    prev
                                                        ? 'Previous page'
                                                        : next
                                                          ? 'Next page'
                                                          : `Page ${link.label}`
                                                }
                                                className={`${base} transition-colors ${
                                                    link.active
                                                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                                                        : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:text-primary hover:ring-primary/30'
                                                }`}
                                            >
                                                {content}
                                            </Link>
                                        );
                                    })}
                                </nav>
                            )}

                            {/* Sourcing strip */}
                            <div className="mt-12 flex flex-col gap-5 overflow-hidden rounded-2xl bg-gradient-to-r from-primary-900 to-primary-800 p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
                                <div className="flex items-start gap-4">
                                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-electric-300">
                                        <PackageSearch
                                            className="h-6 w-6"
                                            strokeWidth={1.7}
                                        />
                                    </span>
                                    <div>
                                        <h2 className="text-lg font-semibold">
                                            Can&rsquo;t find your part?
                                        </h2>
                                        <p className="mt-1 text-sm leading-relaxed text-white/70">
                                            Send us the make, model or part
                                            number and our team will help you
                                            source it.
                                        </p>
                                    </div>
                                </div>
                                <Link
                                    href={CONTACT_URL}
                                    className="group inline-flex h-11 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-electric-500 px-6 text-sm font-semibold text-primary-950 transition-colors hover:bg-electric-400 sm:self-auto"
                                >
                                    Contact us
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Category sheet (below lg): slides up from the bottom. */}
            <Transition show={sheetOpen} as={Fragment}>
                <Dialog
                    onClose={setSheetOpen}
                    className="relative z-50 lg:hidden"
                >
                    <TransitionChild
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-primary-950/50 backdrop-blur-sm" />
                    </TransitionChild>

                    <div className="fixed inset-x-0 bottom-0 flex max-h-[85vh]">
                        <TransitionChild
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="translate-y-full"
                            enterTo="translate-y-0"
                            leave="ease-in duration-200"
                            leaveFrom="translate-y-0"
                            leaveTo="translate-y-full"
                        >
                            <DialogPanel className="flex h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl">
                                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                                    <DialogTitle className="text-base font-semibold text-gray-900">
                                        Browse by category
                                    </DialogTitle>
                                    <button
                                        type="button"
                                        onClick={() => setSheetOpen(false)}
                                        aria-label="Close categories"
                                        className="grid h-9 w-9 cursor-pointer place-items-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
                                    >
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                                <div className="min-h-0 flex-1">
                                    <ProductListFilters
                                        categories={categories}
                                        activeCategory={filters.category}
                                        onSelect={selectCategory}
                                    />
                                </div>
                            </DialogPanel>
                        </TransitionChild>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
}
