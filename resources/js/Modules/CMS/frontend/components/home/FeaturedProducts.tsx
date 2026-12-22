import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { useMemo } from 'react';

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';
import type { HomeProduct } from '@/Modules/CMS/frontend/types/home/home';
import type { Product } from '@/Modules/Product/frontend';
import ProductCard from '@/Modules/Product/frontend/components/products/ProductCard';

interface FeaturedProductsProps {
    products: HomeProduct[];
}

/** Two rows of four on desktop. */
const MAX_SHOWN = 8;

/** The home payload carries only what a card needs; fill the rest of `Product` so the shared card and quick-view modal can render it. */
function toProduct(product: HomeProduct): Product {
    return {
        id: product.id,
        category_id: null,
        name: product.title,
        slug: product.slug,
        description: null,
        is_featured: true,
        status: 'published',
        image_url: product.image ?? null,
        created_at: '',
        updated_at: '',
    };
}

const FeaturedProducts = ({ products }: FeaturedProductsProps) => {
    const [headingRef, headingVisible] = useRevealOnScroll();
    const [listRef, listVisible] = useRevealOnScroll<HTMLUListElement>({
        threshold: 0.05,
    });

    const shown = useMemo(
        () => products.slice(0, MAX_SHOWN).map(toProduct),
        [products],
    );

    if (shown.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="featured-products-heading"
            className="bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div
                    ref={headingRef}
                    className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between ${revealClasses(headingVisible)}`}
                >
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
                            Featured Products
                        </span>
                        <h2
                            id="featured-products-heading"
                            className="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                        >
                            Equipment our engineers specify most
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                            Original equipment from internationally recognised
                            brands. Ask us about any part number you need.
                        </p>
                    </div>
                    <Link
                        href="/products"
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
                    >
                        View all products
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* Phones/tablets: a swipeable row that snaps card by card. Desktop: a 4-column grid. */}
                <ul
                    ref={listRef}
                    className="-mx-4 mt-12 flex snap-x snap-mandatory scroll-px-4 scrollbar-none gap-4 overflow-x-auto px-4 pt-2 pb-6 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:snap-none lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
                >
                    {shown.map((product, index) => (
                        <li
                            key={product.id}
                            style={{ transitionDelay: `${(index % 4) * 80}ms` }}
                            className={`w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-auto ${revealClasses(listVisible)}`}
                        >
                            <ProductCard product={product} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default FeaturedProducts;
