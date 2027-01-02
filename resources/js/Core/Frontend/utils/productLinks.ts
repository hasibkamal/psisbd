interface CategoryLinkParams {
    categorySlug?: string | null;
}

/**
 * Builds a `/products` listing URL filtered by category, matching the query
 * param `ProductController::index()` reads. It resolves the category via
 * `findBySlug()`, so a slug must be passed here, not an ID.
 */
export function buildCategoryProductsUrl({
    categorySlug,
}: CategoryLinkParams): string {
    return categorySlug
        ? `/products?${new URLSearchParams({ category: categorySlug }).toString()}`
        : '/products';
}

interface WhatsAppEnquiryParams {
    /** The site phone number, as typed in the admin configuration. */
    phone: string | null | undefined;
    /** Name of the product, service or consultation. */
    name: string;
    /** Site path of its detail page, e.g. `/products/some-slug`. */
    path: string;
}

/**
 * wa.me only accepts international numbers as bare digits (no `+`, `00` or leading zero).
 * Local Bangladeshi mobiles (`01XXXXXXXXX`) get the country code.
 */
function toWhatsAppNumber(phone: string): string {
    const digits = phone.replace(/\D/g, '').replace(/^00/, '');

    return /^01\d{9}$/.test(digits) ? `88${digits}` : digits;
}

/**
 * Builds a WhatsApp chat link with an enquiry about one item pre-filled, or `null`
 * when the site has no phone number.
 */
export function buildWhatsAppEnquiryUrl({
    phone,
    name,
    path,
}: WhatsAppEnquiryParams): string | null {
    const number = toWhatsAppNumber(phone ?? '');

    if (!number) {
        return null;
    }

    const origin = typeof window === 'undefined' ? '' : window.location.origin;
    const message = `Hi Team, I am interested in "${name}". Could you please assist? ${origin}${path}`;

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
