import { Link } from '@inertiajs/react';
import { IoArrowForward } from 'react-icons/io5';

import ImageWithFallback from '@/Core/Frontend/components/ImageWithFallback';
import type { Product } from '@/Modules/Product/frontend/types/products/product';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const productUrl = `/products/${product.slug}`;
    const image = product.image_url ?? undefined;

    return (
        <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
            {/* Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/60 bg-muted">
                <Link href={productUrl} className="block h-full w-full">
                    <ImageWithFallback alt={product.name} src={image} />
                </Link>
            </div>

            {/* Content */}
            <div className="flex min-w-0 flex-1 flex-col gap-1 p-3">
                {/* `line-clamp-2` caps the height but not the width: without
                        `wrap-anywhere` a single long word is one unbreakable line
                        that widens the card past its grid track. */}
                <Link
                    href={productUrl}
                    title={product.name}
                    className="line-clamp-2 text-sm leading-snug font-semibold wrap-anywhere text-foreground transition-colors hover:text-primary"
                >
                    {product.name}
                </Link>

                <Link
                    href={productUrl}
                    aria-label={`View details of ${product.name}`}
                    className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-xs font-semibold text-primary"
                >
                    View details
                    <IoArrowForward className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
            </div>
        </div>
    );
};

export default ProductCard;
