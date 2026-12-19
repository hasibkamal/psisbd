/**
 * Client-side mirrors of the limits StoreProductRequest and
 * UpdateProductRequest enforce, so an out-of-range value is rejected the
 * moment it's entered instead of only after a round trip to the server.
 *
 * File sizes mirror the `max:2048` (kilobyte) rule on `seo_og_image` /
 * `image`. The numeric limits are practical ceilings
 * picked well inside their column's real (much larger) capacity.
 */
export const IMAGE_FILE_MAX_BYTES = 2048 * 1024;

export function formatMegabytes(bytes: number): string {
    return `${Math.round(bytes / (1024 * 1024))} MB`;
}

/** The product's own display-order value. */
export const SORT_ORDER_MAX = 1000000;
