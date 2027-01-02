import { Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Check,
    ChevronRight,
    Lightbulb,
    MessageSquareText,
    Package,
    Phone,
    Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement, useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

import {
    buildCategoryProductsUrl,
    buildWhatsAppEnquiryUrl,
} from '@/Core/Frontend/utils/productLinks';
import { tableWidthToMinWidth } from '@/Core/Shared/utils/rich-text';
import ProductCard from '@/Modules/Product/frontend/components/products/ProductCard';
import type { Product } from '@/Modules/Product/frontend/types/products/product';

interface ProductDetailsProps {
    product: Product;
    relatedProducts?: Product[];
}

type SpecRow = { label: string; value: string };

/**
 * Styling for rich-text HTML from the admin editor (text, images, tables) — responsive by default.
 *
 * These mirror `.rte-content` in `css/admin/rich-text-editor.css`, so the storefront renders
 * what the admin previewed while writing. Every node the toolbar can produce needs a rule
 * here: Tailwind's preflight resets `ol,ul,menu{list-style:none}` and `h1..h6{font-size:inherit}`,
 * so anything left unstyled silently collapses into plain body text — which is exactly how a
 * bullet list ended up rendering as three unmarked paragraphs. When the editor gains a node,
 * add it here too.
 *
 * Tiptap serializes tables with the editor's own pixel sizing baked in as inline
 * styles — `style="width: 970px"` plus a `<colgroup>` of pixel widths. That is the
 * admin editor's content width, not the storefront's, so tables need to stretch when
 * the panel is wider than the editor was and scroll when it is narrower:
 *
 * - `w-full!` stretches the table to the panel; the `!` beats any inline `width` still
 *   present.
 * - The floor that makes it scroll instead of crushing every column is the inline
 *   `min-width` that `tableWidthToMinWidth()` leaves on the table — deliberately a
 *   pixel length rather than a `min-w-max` CSS rule, which only worked in Blink.
 * - That helper also sets `table-layout: auto` (which beats `table-fixed`), so a column
 *   is never drawn narrower than its own longest word, and wraps each table in
 *   `.rte-table-scroll`. Every table therefore takes the panel's width and scrolls
 *   inside its own box; the margins live on that box, which is why the table has none.
 */
const RICH_TEXT_CLASSES =
    'min-w-0 overflow-x-auto text-sm leading-7 wrap-break-word text-muted-foreground [&_a]:text-primary [&_a]:underline [&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/40 [&_blockquote]:pl-4 [&_blockquote]:italic [&_figure]:my-4 [&_h1]:mt-6 [&_h1]:mb-3 [&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-foreground [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-foreground [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-foreground [&_h4]:mt-4 [&_h4]:mb-2 [&_h4]:text-sm [&_h4]:font-semibold [&_h4]:text-foreground [&_hr]:my-6 [&_hr]:border-border [&_iframe]:max-w-full [&_img]:my-4 [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-lg [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-3 [&_strong]:font-semibold [&_strong]:text-foreground [&_.rte-table-scroll]:my-4 [&_.rte-table-scroll]:max-w-full [&_.rte-table-scroll]:overflow-x-auto [&_.rte-table-scroll]:overflow-y-hidden [&_table]:my-0 [&_table]:table-fixed [&_table]:w-full! [&_table]:rounded-lg [&_table]:border [&_table]:border-border [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_td]:align-top [&_td_p]:my-0 [&_th]:border [&_th]:border-border [&_th]:bg-muted/50 [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_th]:text-foreground [&_th_p]:my-0 [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li>p]:my-0 [&_h5]:mt-4 [&_h5]:mb-2 [&_h5]:text-sm [&_h5]:font-semibold [&_h5]:text-foreground [&_h6]:mt-4 [&_h6]:mb-2 [&_h6]:text-xs [&_h6]:font-semibold [&_h6]:tracking-wide [&_h6]:text-foreground [&_h6]:uppercase [&_code]:rounded-xs [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-foreground [&_ul[data-type=taskList]]:list-none [&_ul[data-type=taskList]]:pl-0 [&_ul[data-type=taskList]_li]:flex [&_ul[data-type=taskList]_li]:items-start [&_ul[data-type=taskList]_li]:gap-2 [&_ul[data-type=taskList]_li>label]:mt-1 [&_ul[data-type=taskList]_li>label]:select-none [&_ul[data-type=taskList]_li>div]:min-w-0 [&_ul[data-type=taskList]_li>div]:flex-1 [&_ul[data-type=taskList]_input]:pointer-events-none [&_ul[data-type=taskList]_input]:size-3.5 [&_ul[data-type=taskList]_input]:accent-primary [&>*:first-child]:mt-0';

/** The description is rich-text HTML; flatten it to plain text with paragraph breaks and "•" bullets. */
function htmlToPlainText(html: string): string {
    return html
        .replace(/<(br|\/p|\/div|\/h[1-6]|\/li|\/ul|\/ol)[^>]*>/gi, '\n\n')
        .replace(/<li[^>]*>/gi, '• ')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#0?39;|&apos;/gi, "'")
        .replace(/&amp;/gi, '&')
        .trim();
}

const CONTACT_URL = '/contact';

/** Engineering follow-ups offered under the specifications. */
const SERVICE_LINKS: {
    href: string;
    title: string;
    text: string;
    icon: LucideIcon;
}[] = [
    {
        href: '/services',
        title: 'Engineering services',
        text: 'Installation, commissioning and maintenance',
        icon: Wrench,
    },
    {
        href: '/consultations',
        title: 'Consultations',
        text: 'Audits, studies and expert advice',
        icon: Lightbulb,
    },
];

/** Shared eyebrow + heading for the sections below the top area. */
function SectionHeading({
    eyebrow,
    title,
    id,
}: {
    eyebrow: string;
    title: string;
    id: string;
}) {
    return (
        <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-electric-600 uppercase">
                {eyebrow}
            </p>
            <h2
                id={id}
                className="mt-2 text-2xl font-bold tracking-tight text-gray-900"
            >
                {title}
            </h2>
        </div>
    );
}

const ProductDetails: React.FC<ProductDetailsProps> = ({
    product,
    relatedProducts = [],
}) => {
    const phone = usePage<{
        configuration?: { configuration?: { phone?: string | null } };
    }>().props.configuration?.configuration?.phone;
    const whatsappUrl = buildWhatsAppEnquiryUrl({
        phone,
        name: product.name,
        path: `/products/${product.slug}`,
    });

    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(product.image_url) && !imageFailed;

    /** `specifications` is a JSON-cast column whose shape varies (and may be malformed in seed data) — parse defensively. */
    const specifications = useMemo((): SpecRow[] => {
        const raw = product.specifications;

        if (!raw) {
            return [];
        }

        try {
            const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;

            if (Array.isArray(parsed)) {
                return (parsed as unknown[])
                    .filter(
                        (item): item is Record<string, unknown> =>
                            Boolean(item) && typeof item === 'object',
                    )
                    .map((item) => ({
                        label: String(item.label ?? item.name ?? ''),
                        value: String(item.value ?? ''),
                    }))
                    .filter((item) => item.label || item.value);
            }

            if (parsed && typeof parsed === 'object') {
                return Object.entries(parsed as Record<string, unknown>).map(
                    ([label, value]) => ({
                        label,
                        value: String(value ?? ''),
                    }),
                );
            }
        } catch {
            // Not parseable JSON — falls back to the description preview.
        }

        return [];
    }, [product.specifications]);

    /** Full technical table, from the parsed specifications. */
    const specRows = specifications;

    /** Description split into plain paragraphs and "•" bullet lines. */
    const description = useMemo(() => {
        const paragraphs: string[] = [];
        const bullets: string[] = [];

        htmlToPlainText(String(product.description ?? ''))
            .split(/\n\n+/)
            .forEach((part) => {
                const lines = part
                    .split('\n')
                    .map((line) => line.trim())
                    .filter(Boolean);
                const textLines = lines.filter((line) => !line.startsWith('•'));

                if (textLines.length) {
                    paragraphs.push(textLines.join(' '));
                }

                lines
                    .filter((line) => line.startsWith('•'))
                    .forEach((line) => bullets.push(line.replace(/^•\s*/, '')));
            });

        return { paragraphs, bullets };
    }, [product.description]);

    /** Rich-text descriptions come straight from the admin editor; render the HTML when tags are present. */
    const isRichDescription = /<[a-z][^>]*>/i.test(
        String(product.description ?? ''),
    );

    /** Specifications may also be rich-text HTML (table/text/lists/images) instead of structured JSON. */
    const rawSpecifications = product.specifications;
    const isRichSpecifications =
        typeof rawSpecifications === 'string' &&
        /<[a-z][^>]*>/i.test(rawSpecifications);

    const related = relatedProducts.slice(0, 6);
    const categoryUrl = product.category
        ? buildCategoryProductsUrl({ categorySlug: product.category.slug })
        : '/products';

    const hasDescription =
        isRichDescription ||
        description.paragraphs.length > 0 ||
        description.bullets.length > 0;

    return (
        <div className="bg-background">
            {/* ── Top: image + the product's own overview ── */}
            <section className="border-b border-gray-200/70 bg-white">
                <div className="mx-auto max-w-screen-2xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10 xl:px-10">
                    <nav
                        aria-label="Breadcrumb"
                        className="flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-gray-500"
                    >
                        <Link
                            href="/"
                            className="transition-colors hover:text-primary"
                        >
                            Home
                        </Link>
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        <Link
                            href="/products"
                            className="transition-colors hover:text-primary"
                        >
                            Products
                        </Link>
                        {product.category && (
                            <>
                                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                                <Link
                                    href={categoryUrl}
                                    className="transition-colors hover:text-primary"
                                >
                                    {product.category.name}
                                </Link>
                            </>
                        )}
                        <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                        <span
                            aria-current="page"
                            className="max-w-[16rem] truncate text-gray-900 sm:max-w-md"
                        >
                            {product.name}
                        </span>
                    </nav>

                    <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
                        {/* Media: stays in view on desktop while a long overview scrolls. */}
                        <div className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
                            <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-b from-gray-50 to-gray-100 ring-1 ring-gray-200/80 sm:aspect-[4/3]">
                                {showImage ? (
                                    <img
                                        src={product.image_url ?? undefined}
                                        alt={product.name}
                                        onError={() => setImageFailed(true)}
                                        className="h-full w-full object-contain p-8 sm:p-12"
                                    />
                                ) : (
                                    <div
                                        aria-hidden="true"
                                        className="relative grid h-full w-full place-items-center"
                                    >
                                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(1_50_138/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(1_50_138/0.07)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] bg-[size:40px_40px]" />
                                        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-400/15 blur-3xl" />
                                        <Package
                                            strokeWidth={0.9}
                                            className="relative h-28 w-28 text-primary/25 sm:h-36 sm:w-36"
                                        />
                                    </div>
                                )}
                                {product.is_featured && (
                                    <span className="absolute top-4 left-4 rounded-full bg-electric-500 px-3 py-1 text-xs font-semibold tracking-wide text-primary-950 uppercase">
                                        Featured
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Overview: title, full description, then the one action. */}
                        <div className="flex min-w-0 flex-col lg:col-span-6">
                            {product.category && (
                                <Link
                                    href={categoryUrl}
                                    className="self-start rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase transition-colors hover:bg-primary/15"
                                >
                                    {product.category.name}
                                </Link>
                            )}
                            <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance wrap-anywhere text-gray-900 lg:text-4xl">
                                {product.name}
                            </h1>

                            <div className="mt-6 border-t border-gray-100 pt-6">
                                {isRichDescription && (
                                    <div
                                        className={RICH_TEXT_CLASSES}
                                        dangerouslySetInnerHTML={{
                                            __html: tableWidthToMinWidth(
                                                String(
                                                    product.description ?? '',
                                                ),
                                            ),
                                        }}
                                    />
                                )}
                                {!isRichDescription &&
                                    description.paragraphs.map(
                                        (paragraph, i) => (
                                            <p
                                                key={i}
                                                className="mt-4 text-base leading-relaxed wrap-break-word text-gray-600 first:mt-0"
                                            >
                                                {paragraph}
                                            </p>
                                        ),
                                    )}
                                {!isRichDescription &&
                                    description.bullets.length > 0 && (
                                        <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                                            {description.bullets.map(
                                                (bullet, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-start gap-3 text-sm leading-relaxed wrap-break-word text-gray-700"
                                                    >
                                                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-electric-500/15 text-electric-700">
                                                            <Check className="h-3 w-3" />
                                                        </span>
                                                        {bullet}
                                                    </li>
                                                ),
                                            )}
                                        </ul>
                                    )}
                                {!hasDescription && (
                                    <p className="text-base text-gray-500">
                                        Ask us for the datasheet or full details
                                        of this product.
                                    </p>
                                )}
                            </div>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                <Link
                                    href={CONTACT_URL}
                                    className="group inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-primary-700 sm:text-base"
                                >
                                    <MessageSquareText className="h-4.5 w-4.5" />
                                    Ask about this product
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1da851] px-6 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-[#189447] sm:text-base"
                                    >
                                        <FaWhatsapp
                                            aria-hidden="true"
                                            className="h-5 w-5"
                                        />
                                        Ask on WhatsApp
                                    </a>
                                )}
                                {phone && (
                                    <a
                                        href={`tel:${phone.replace(/\s/g, '')}`}
                                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold text-primary ring-1 ring-primary/25 transition-colors hover:bg-primary/5 sm:text-base"
                                    >
                                        <Phone className="h-4 w-4" />
                                        Call us
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <div className="mx-auto max-w-screen-2xl space-y-8 px-4 py-10 sm:px-6 lg:space-y-10 lg:px-8 lg:py-14 xl:px-10">
                {/* ── Specifications ── */}
                <section
                    id="specifications"
                    aria-labelledby="specifications-heading"
                    className="rounded-2xl bg-white p-6 ring-1 ring-gray-200/80 sm:p-8 lg:p-10"
                >
                    <SectionHeading
                        id="specifications-heading"
                        eyebrow="Technical data"
                        title="Specifications"
                    />
                    <div className="mt-6">
                        {isRichSpecifications ? (
                            <div
                                className={RICH_TEXT_CLASSES}
                                dangerouslySetInnerHTML={{
                                    __html: tableWidthToMinWidth(
                                        rawSpecifications as string,
                                    ),
                                }}
                            />
                        ) : specRows.length > 0 ? (
                            <div className="overflow-hidden rounded-xl ring-1 ring-gray-200/80">
                                <table className="w-full table-fixed text-sm">
                                    <tbody>
                                        {specRows.map((row, i) => (
                                            <tr
                                                key={i}
                                                className="odd:bg-gray-50"
                                            >
                                                <th
                                                    scope="row"
                                                    className="w-2/5 px-4 py-3.5 text-left align-top font-medium wrap-break-word text-gray-500 sm:w-1/3 sm:px-6"
                                                >
                                                    {row.label}
                                                </th>
                                                <td className="px-4 py-3.5 align-top font-semibold wrap-break-word text-gray-900 sm:px-6">
                                                    {row.value}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500">
                                Specifications are available on request.
                            </p>
                        )}
                    </div>
                </section>

                {/* ── Services band ── */}
                <section
                    aria-labelledby="install-heading"
                    className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-primary-900 via-primary-800 to-primary-950 p-6 text-white sm:p-8 lg:p-10"
                >
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_left,black,transparent_70%)] bg-[size:44px_44px]"
                    />
                    <div
                        aria-hidden="true"
                        className="absolute -top-24 -right-16 -z-10 h-72 w-72 rounded-full bg-electric-500/20 blur-[100px]"
                    />
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                        <div className="lg:col-span-5">
                            <h2
                                id="install-heading"
                                className="text-2xl font-bold tracking-tight text-balance"
                            >
                                Need it installed or commissioned?
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
                                Our engineers can install, commission and
                                maintain the equipment we supply, or advise you
                                before you buy.
                            </p>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                            {SERVICE_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="group flex items-center gap-4 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10 transition-colors duration-300 hover:bg-white/10 hover:ring-electric-400/40"
                                >
                                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric-500/15 text-electric-300 transition-colors duration-300 group-hover:bg-electric-500 group-hover:text-primary-950">
                                        {createElement(link.icon, {
                                            className: 'h-5 w-5',
                                        })}
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-semibold">
                                            {link.title}
                                        </span>
                                        <span className="mt-0.5 block text-sm text-white/60">
                                            {link.text}
                                        </span>
                                    </span>
                                    <ArrowRight className="h-4 w-4 shrink-0 text-white/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-electric-300" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── Related products ── */}
                {related.length > 0 && (
                    <section id="related" aria-labelledby="related-heading">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <SectionHeading
                                id="related-heading"
                                eyebrow="Keep browsing"
                                title="Related products"
                            />
                            <Link
                                href={categoryUrl}
                                className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
                            >
                                {product.category
                                    ? `More in ${product.category.name}`
                                    : 'All products'}
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </div>
                        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                            {related.map((item) => (
                                <li key={item.id}>
                                    <ProductCard product={item} />
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
