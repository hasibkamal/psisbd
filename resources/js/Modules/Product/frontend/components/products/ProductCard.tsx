import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, Package } from 'lucide-react';
import { useMemo, useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type { Product } from '@/Modules/Product/frontend/types/products/product';

interface ProductCardProps {
    product: Product;
    /** `grid` (default) is the tile; `list` is a horizontal row for scanning many items. */
    variant?: 'grid' | 'list';
}

/** One-line card summary: the meta description, else the plain text of the description. */
function productSummary(product: Product): string {
    const source =
        product.seo_meta_description ||
        (product.description ?? '').replace(/<[^>]+>/g, ' ');

    return source
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Image shapes (width ÷ height) that fill the frame: landscape photos. Anything squarer, taller
 * or much wider (typically a product cut-out) is shown whole on white instead, so it is never
 * cropped. The grid frame is 4:3, the list thumbnail square.
 */
const FILL_RANGE = { grid: [1.15, 1.8], list: [0.75, 1.6] } as const;

/**
 * Product image, or a branded blueprint panel when there is none or it fails to load. Photos fill
 * the frame edge to edge; cut-outs sit whole on white with some breathing room. Starts as "fill"
 * (same on the server and in the browser) and settles once the image's real shape is known.
 */
function ProductMedia({
    product,
    compact = false,
}: {
    product: Product;
    compact?: boolean;
}) {
    const [failed, setFailed] = useState(false);
    const [fill, setFill] = useState(true);
    const showImage = Boolean(product.image_url) && !failed;

    // Also called from the ref, for images that finished loading before hydration.
    const measure = (image: HTMLImageElement | null) => {
        if (!image?.naturalWidth || !image.naturalHeight) {
            return;
        }

        const [min, max] = FILL_RANGE[compact ? 'list' : 'grid'];
        const ratio = image.naturalWidth / image.naturalHeight;
        setFill(ratio >= min && ratio <= max);
    };

    if (showImage) {
        return (
            <img
                ref={measure}
                src={product.image_url ?? undefined}
                alt={product.name}
                loading="lazy"
                decoding="async"
                onLoad={(event) => measure(event.currentTarget)}
                onError={() => setFailed(true)}
                className={cn(
                    'h-full w-full transition-transform duration-500 ease-out group-hover:scale-105',
                    fill
                        ? 'object-cover'
                        : cn('object-contain', compact ? 'p-2' : 'p-5'),
                )}
            />
        );
    }

    return (
        <div
            aria-hidden="true"
            className="relative grid h-full w-full place-items-center overflow-hidden"
        >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(1_50_138/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(1_50_138/0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] bg-[size:24px_24px]" />
            <Package
                strokeWidth={1.1}
                className={`relative text-primary/25 transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-6 ${compact ? 'h-10 w-10' : 'h-16 w-16'}`}
            />
        </div>
    );
}

const ProductCard = ({ product, variant = 'grid' }: ProductCardProps) => {
    const productUrl = `/products/${product.slug}`;
    const summary = useMemo(() => productSummary(product), [product]);
    const categoryName = product.category?.name;

    if (variant === 'list') {
        return (
            <article className="group relative flex items-stretch gap-4 overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-gray-200/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:ring-primary/25 sm:gap-6 sm:p-4">
                <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-primary to-electric-500 transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="relative isolate aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-gray-200/70 sm:w-32">
                    <ProductMedia product={product} compact />
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center py-1">
                    {categoryName && (
                        <p className="text-xs font-semibold tracking-wider text-electric-600 uppercase">
                            {categoryName}
                        </p>
                    )}
                    <h3 className="mt-1 text-base leading-snug font-semibold wrap-anywhere text-gray-900 transition-colors group-hover:text-primary sm:text-lg">
                        {/* Stretched link: the whole row is clickable. */}
                        <Link
                            href={productUrl}
                            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary/50"
                        >
                            {product.name}
                        </Link>
                    </h3>
                    {summary && (
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
                            {summary}
                        </p>
                    )}
                </div>

                <span
                    aria-hidden="true"
                    className="hidden h-11 w-11 shrink-0 place-items-center self-center rounded-full border border-gray-200 text-gray-400 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white sm:grid"
                >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
            </article>
        );
    }

    return (
        <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/25">
            <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-electric-500 transition-transform duration-500 group-hover:scale-x-100"
            />

            <div className="relative isolate aspect-4/3 overflow-hidden border-b border-gray-100 bg-white">
                <ProductMedia product={product} />
            </div>

            <div className="flex flex-1 flex-col p-5">
                {categoryName && (
                    <p className="mb-1.5 truncate text-[0.6875rem] font-semibold tracking-wider text-electric-600 uppercase">
                        {categoryName}
                    </p>
                )}
                <h3 className="line-clamp-2 text-base leading-snug font-semibold wrap-anywhere text-gray-900 transition-colors group-hover:text-primary">
                    {/* Stretched link: the whole card is clickable. */}
                    <Link
                        href={productUrl}
                        title={product.name}
                        className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-primary/50"
                    >
                        {product.name}
                    </Link>
                </h3>
                {summary && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-600">
                        {summary}
                    </p>
                )}

                <span
                    aria-hidden="true"
                    className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary"
                >
                    View details
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
            </div>
        </article>
    );
};

export default ProductCard;
