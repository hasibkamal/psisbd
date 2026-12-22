import { Link } from '@inertiajs/react';

import { useState } from 'react';
import { IoArrowForward, IoExpand } from 'react-icons/io5';

import ImageWithFallback from '@/Core/Frontend/components/ImageWithFallback';
import ProductModal from '@/Modules/Product/frontend/components/products/ProductModal';
import type { Product } from '@/Modules/Product/frontend/types/products/product';

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [modalOpen, setModalOpen] = useState(false);

    const productUrl = `/products/${product.slug}`;
    const image = product.image_url ?? undefined;

    return (
        <>
            {modalOpen && (
                <ProductModal
                    product={product}
                    modalOpen={modalOpen}
                    setModalOpen={setModalOpen}
                />
            )}

            <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
                {/* Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-border/60 bg-muted">
                    <Link href={productUrl} className="block h-full w-full">
                        <ImageWithFallback alt={product.name} src={image} />
                    </Link>

                    {/* Quick view */}
                    <div className="absolute inset-x-1 bottom-3 flex justify-center opacity-100 transition-all group-hover:visible group-hover:opacity-100 lg:invisible lg:bottom-0 lg:opacity-0 lg:group-hover:bottom-3">
                        <button
                            type="button"
                            aria-label="Quick view"
                            onClick={() => setModalOpen(!modalOpen)}
                            className="relative inline-flex h-auto cursor-pointer items-center justify-center rounded-full bg-background px-4 py-2 text-xs text-muted-foreground shadow-lg transition-colors hover:bg-muted hover:text-primary focus:ring-1 focus:ring-primary focus:ring-offset-1 focus:outline-none"
                        >
                            <IoExpand />
                            <span className="ms-1 hidden lg:block xl:block">
                                Quick View
                            </span>
                        </button>
                    </div>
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
        </>
    );
};

export default ProductCard;
