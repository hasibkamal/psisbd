import { LayoutGrid, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';

import type { ProductCategory } from '@/Modules/Product/frontend/types/products/product';

interface ProductListFiltersProps {
    categories: ProductCategory[];
    /** Slug of the selected category; empty for all products. */
    activeCategory?: string | null;
    onSelect: (slug: string) => void;
}

/**
 * Category navigator for the catalogue: an "All products" entry, then every
 * category with its product count. With 100+ categories a dropdown is slow to
 * scan, so the list can be narrowed by typing.
 */
const ProductListFilters = ({
    categories,
    activeCategory,
    onSelect,
}: ProductListFiltersProps) => {
    const [query, setQuery] = useState('');

    const total = useMemo(
        () =>
            categories.reduce(
                (sum, category) => sum + (category.products_count ?? 0),
                0,
            ),
        [categories],
    );

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();

        return categories.filter(
            (category) =>
                (category.products_count ?? 1) > 0 &&
                (!needle || category.name.toLowerCase().includes(needle)),
        );
    }, [categories, query]);

    const itemClasses = (active: boolean) =>
        `group flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors duration-200 ${
            active
                ? 'bg-primary font-semibold text-white shadow-md shadow-primary/20'
                : 'text-gray-700 hover:bg-primary/5 hover:text-primary'
        }`;

    const countClasses = (active: boolean) =>
        `shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
            active
                ? 'bg-white/15 text-white'
                : 'bg-gray-100 text-gray-500 group-hover:bg-primary/10 group-hover:text-primary'
        }`;

    return (
        <div className="flex h-full min-h-0 flex-col">
            <div className="px-4 pt-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-gray-900 uppercase">
                    Categories
                </p>
                <div className="relative mt-3">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Find a category…"
                        aria-label="Find a category"
                        className="h-10 w-full rounded-xl border border-gray-200 bg-gray-50 pr-9 pl-9 text-sm text-gray-900 transition-colors outline-none placeholder:text-gray-400 focus:border-primary/40 focus:bg-white focus:ring-2 focus:ring-primary/15 [&::-webkit-search-cancel-button]:hidden"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery('')}
                            aria-label="Clear category search"
                            className="absolute top-1/2 right-2 grid h-6 w-6 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    )}
                </div>
            </div>

            <nav
                aria-label="Product categories"
                className="mt-3 min-h-0 flex-1 [scrollbar-width:thin] overflow-y-auto overscroll-contain px-2 pb-3"
            >
                <ul className="space-y-0.5">
                    {!query && (
                        <li>
                            <button
                                type="button"
                                onClick={() => onSelect('')}
                                aria-current={
                                    !activeCategory ? 'true' : undefined
                                }
                                className={itemClasses(!activeCategory)}
                            >
                                <span className="flex items-center gap-2">
                                    <LayoutGrid className="h-4 w-4 shrink-0" />
                                    All products
                                </span>
                                {total > 0 && (
                                    <span
                                        className={countClasses(
                                            !activeCategory,
                                        )}
                                    >
                                        {total}
                                    </span>
                                )}
                            </button>
                        </li>
                    )}

                    {visible.map((category) => {
                        const active = category.slug === activeCategory;

                        return (
                            <li key={category.id}>
                                <button
                                    type="button"
                                    onClick={() => onSelect(category.slug)}
                                    aria-current={active ? 'true' : undefined}
                                    className={itemClasses(active)}
                                >
                                    <span className="min-w-0 truncate">
                                        {category.name}
                                    </span>
                                    {category.products_count !== undefined && (
                                        <span className={countClasses(active)}>
                                            {category.products_count}
                                        </span>
                                    )}
                                </button>
                            </li>
                        );
                    })}
                </ul>

                {visible.length === 0 && (
                    <p className="px-3 py-6 text-center text-sm text-gray-500">
                        No category matches &ldquo;{query}&rdquo;.
                    </p>
                )}
            </nav>
        </div>
    );
};

export default ProductListFilters;
