import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react';
import { Link, usePage } from '@inertiajs/react';

import { Fragment, useMemo, useRef, useState } from 'react';

// internal imports
import {
    FiCheck,
    FiChevronRight,
    FiFileText,
    FiList,
    FiPlus,
} from 'react-icons/fi';
import useProductAction from '@/Core/Frontend/composables/useProductAction';
import { buildCategoryProductsUrl } from '@/Core/Frontend/utils/productLinks';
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

/** Hero blurb preview lengths: below `lg`, and from `lg` up. */
const HERO_LIMIT_SMALL = 200;
const HERO_LIMIT_LARGE = 250;

/** Trims to `limit`, backing up to the last word boundary so the preview never cuts mid-word. */
function truncate(text: string, limit: number): string {
    if (text.length <= limit) {
        return text;
    }

    const cut = text.slice(0, limit);
    const lastSpace = cut.lastIndexOf(' ');

    return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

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

const ProductDetails: React.FC<ProductDetailsProps> = ({
    product,
    relatedProducts,
}) => {
    const { image, handleAddToCart } = useProductAction({ product });

    // WhatsApp's click-to-chat link needs the number in international format, digits only.
    const whatsappNumber = (
        usePage<{
            configuration?: { configuration?: { phone?: string | null } };
        }>().props.configuration?.configuration?.phone ?? ''
    ).replace(/\D/g, '');

    /** Controlled so the hero's "Read more" can open the Description tab directly. */
    const [activeTab, setActiveTab] = useState(0);
    const tabsRef = useRef<HTMLDivElement | null>(null);

    /** Jumps down to the Description tab; scroll-margin on the section clears the sticky header. */
    const handleReadMore = () => {
        setActiveTab(0);
        tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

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

    /*
     * Preview the whole description, not just its first paragraph — that paragraph is
     * often a handful of words ("General Purpose Drive"), which left the hero looking
     * empty next to a Read more link. Flattened to one run of text so the character
     * limits below cut at a predictable place.
     */
    const heroDescription = useMemo(
        () =>
            [...description.paragraphs, ...description.bullets]
                .join(' ')
                .replace(/\s+/g, ' ')
                .trim(),
        [description],
    );

    /** Only offer "Read more" when the preview actually cut something off. */
    const showDescriptionReadMore = heroDescription.length > HERO_LIMIT_SMALL;

    /* Between the two limits only the small-screen preview is cut, so on lg the button
       would point at an identical paragraph — hide it there. */
    const readMoreOnSmallOnly = heroDescription.length <= HERO_LIMIT_LARGE;

    /** Rich-text descriptions come straight from the admin editor; render the HTML when tags are present. */
    const isRichDescription = /<[a-z][^>]*>/i.test(
        String(product.description ?? ''),
    );

    /** Specifications may also be rich-text HTML (table/text/lists/images) instead of structured JSON. */
    const rawSpecifications = product.specifications;
    const isRichSpecifications =
        typeof rawSpecifications === 'string' &&
        /<[a-z][^>]*>/i.test(rawSpecifications);

    const eyebrow = product.category?.name ?? '';

    const crumbs = [
        { label: 'Home', href: '/' },
        ...(product.category
            ? [
                  {
                      label: product.category.name,
                      href: buildCategoryProductsUrl({
                          categorySlug: product.category.slug,
                      }),
                  },
              ]
            : []),
        { label: product.name, href: '' },
    ];

    return (
        <>
            <div className="bg-white px-0 pb-8 lg:pb-12">
                <div className="container mx-auto max-w-screen-2xl px-3 sm:px-10">
                    {/* Breadcrumb */}
                    <nav className="hidden items-center py-4 md:flex lg:py-6">
                        <ol className="flex w-full min-w-0 flex-wrap items-center gap-1 overflow-hidden">
                            {crumbs.map((crumb, index) => (
                                <Fragment key={crumb.label}>
                                    {index > 0 && (
                                        <li className="text-muted-foreground">
                                            <FiChevronRight className="h-3 w-3" />
                                        </li>
                                    )}
                                    <li className="min-w-0 text-[11px] font-bold tracking-widest wrap-anywhere uppercase">
                                        {index === crumbs.length - 1 ? (
                                            <span className="text-foreground">
                                                {crumb.label}
                                            </span>
                                        ) : (
                                            <Link
                                                href={crumb.href}
                                                className="text-muted-foreground transition-colors hover:text-primary"
                                            >
                                                {crumb.label}
                                            </Link>
                                        )}
                                    </li>
                                </Fragment>
                            ))}
                        </ol>
                    </nav>

                    {/* Top: gallery + summary */}
                    <div className="relative pt-6 md:pt-0 lg:grid lg:grid-cols-2 lg:grid-rows-1 lg:gap-x-10">
                        {/* Gallery — fixed-height media panel on lg (independent of summary height); stacks naturally on smaller screens. Sticky offset clears the sticky site header. */}
                        <div className="lg:sticky lg:top-36 lg:col-span-1 lg:row-end-1 lg:self-start">
                            <div className="flex flex-col lg:flex-row lg:gap-3">
                                <div className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-muted/20 lg:flex-1">
                                    <img
                                        src={image || '/placeholder.png'}
                                        alt={product.name}
                                        className="xl:120 aspect-square w-full object-cover lg:aspect-auto lg:h-100 xl:h-120 2xl:h-128"
                                    />
                                    {/* Compare */}
                                    <button
                                        type="button"
                                        onClick={() => handleAddToCart(1)}
                                        className="group absolute bottom-3 left-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-primary bg-white py-1.5 pr-3 pl-1.5 text-xs font-medium text-primary shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/25 active:translate-y-0 active:scale-[0.98]"
                                    >
                                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                                            <FiPlus className="h-3 w-3 transition-transform duration-300 group-hover:rotate-90" />
                                        </span>
                                        Add to Cart to compare
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Summary */}
                        <div className="z-10 mx-auto mt-6 w-full min-w-0 self-start lg:col-span-1 lg:mx-0 lg:mt-0 lg:max-w-none">
                            {/* Eyebrow */}
                            {eyebrow && (
                                <p className="mb-2 flex min-w-0 items-center gap-2 text-[11px] font-bold tracking-widest wrap-anywhere text-primary uppercase">
                                    <span className="h-1.5 w-1.5 shrink-0 bg-primary" />
                                    {eyebrow}
                                </p>
                            )}

                            {/* Title */}
                            {/* `wrap-anywhere` so an unbroken word cannot set the
                                summary column's min-content width and shove the gallery
                                column off-screen on the two-column layout. */}
                            <h1 className="text-2xl leading-tight font-bold wrap-anywhere text-foreground md:text-3xl">
                                {product.name}
                            </h1>

                            {/* Short description — the rest lives in the Description tab. Both
                                lengths are rendered and swapped by CSS, so the breakpoint costs
                                no JS and survives a resize without re-measuring. */}
                            {heroDescription && (
                                <p className="mt-3 text-sm leading-6 wrap-break-word text-muted-foreground">
                                    <span className="lg:hidden">
                                        {truncate(
                                            heroDescription,
                                            HERO_LIMIT_SMALL,
                                        )}
                                    </span>
                                    <span className="hidden lg:inline">
                                        {truncate(
                                            heroDescription,
                                            HERO_LIMIT_LARGE,
                                        )}
                                    </span>
                                    {showDescriptionReadMore && (
                                        <button
                                            type="button"
                                            onClick={handleReadMore}
                                            className={`ml-1 inline cursor-pointer rounded-sm align-baseline font-semibold text-primary transition-colors hover:text-primary/80 hover:underline focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${
                                                readMoreOnSmallOnly
                                                    ? 'lg:hidden'
                                                    : ''
                                            }`}
                                        >
                                            Read more
                                        </button>
                                    )}
                                </p>
                            )}

                            {/* Actions */}
                            <div className="mt-5 grid grid-cols-1 gap-3">
                                <a
                                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                        `Hi Team, I am interested in "${product.name}". Could you please assist?`,
                                    )}`}
                                    onClick={(e) => {
                                        // Append the live page URL at click time — window is unavailable during SSR.
                                        e.preventDefault();
                                        window.open(
                                            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                                                `Hi Team, I am interested in "${product.name}". Could you please assist?\n\n${window.location.href}`,
                                            )}`,
                                            '_blank',
                                            'noopener,noreferrer',
                                        );
                                    }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative inline-flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-3xl bg-[#25D366] px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5d] hover:shadow-lg hover:shadow-[#25D366]/40 active:translate-y-0 active:scale-[0.98]"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-115"
                                        fill="currentColor"
                                    >
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                    </svg>
                                    Buy on WhatsApp
                                    {/* Reflection sweep on hover */}
                                    <span className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Bottom: full-width tabs */}
                    <div
                        ref={tabsRef}
                        className="mx-auto mt-10 w-full max-w-none scroll-mt-28 rounded-2xl border border-border p-3 sm:p-4 md:scroll-mt-36 lg:mt-16 lg:scroll-mt-40 lg:p-5"
                    >
                        <TabGroup
                            selectedIndex={activeTab}
                            onChange={setActiveTab}
                        >
                            {/* Scrolls sideways on narrow screens so the tabs never wrap or clip */}
                            <div className="[scrollbar-width:none] overflow-x-auto border-b border-border [&::-webkit-scrollbar]:hidden">
                                <TabList className="flex w-max min-w-full items-center gap-6 sm:gap-8">
                                    <Tab className="group relative flex shrink-0 cursor-pointer items-center gap-2 pb-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground focus:outline-none data-selected:text-primary sm:pb-3.5">
                                        <FiFileText className="h-4.5 w-4.5 shrink-0" />
                                        Description
                                        <span className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-primary opacity-0 transition-opacity duration-200 group-data-selected:opacity-100" />
                                    </Tab>
                                    <Tab className="group relative flex shrink-0 cursor-pointer items-center gap-2 pb-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-foreground focus:outline-none data-selected:text-primary sm:pb-3.5">
                                        <FiList className="h-4.5 w-4.5 shrink-0" />
                                        Specifications
                                        <span className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-primary opacity-0 transition-opacity duration-200 group-data-selected:opacity-100" />
                                    </Tab>
                                </TabList>
                            </div>
                            <TabPanels as={Fragment}>
                                <TabPanel className="pt-5">
                                    <p className="mb-4 text-[11px] font-bold tracking-widest text-primary uppercase">
                                        About this product
                                    </p>
                                    {isRichDescription && (
                                        <div
                                            className={RICH_TEXT_CLASSES}
                                            dangerouslySetInnerHTML={{
                                                __html: tableWidthToMinWidth(
                                                    String(
                                                        product.description ??
                                                            '',
                                                    ),
                                                ),
                                            }}
                                        />
                                    )}
                                    {!isRichDescription && (
                                        <div className="space-y-4">
                                            {description.paragraphs.map(
                                                (paragraph, i) => (
                                                    <p
                                                        key={i}
                                                        className="text-sm leading-7 wrap-break-word text-muted-foreground"
                                                    >
                                                        {paragraph}
                                                    </p>
                                                ),
                                            )}
                                        </div>
                                    )}
                                    {!isRichDescription &&
                                        description.bullets.length > 0 && (
                                            <ul className="mt-7 grid gap-x-8 gap-y-4 md:grid-cols-2 xl:grid-cols-3">
                                                {description.bullets.map(
                                                    (bullet, i) => {
                                                        const sepIdx =
                                                            bullet.indexOf(
                                                                ' — ',
                                                            );
                                                        const title =
                                                            sepIdx !== -1
                                                                ? bullet.slice(
                                                                      0,
                                                                      sepIdx,
                                                                  )
                                                                : null;
                                                        const body =
                                                            sepIdx !== -1
                                                                ? bullet.slice(
                                                                      sepIdx +
                                                                          3,
                                                                  )
                                                                : bullet;

                                                        return (
                                                            <li
                                                                key={i}
                                                                className="flex items-start gap-3 text-sm leading-6 wrap-break-word text-muted-foreground"
                                                            >
                                                                <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                                                                    <FiCheck className="h-2.5 w-2.5 text-primary" />
                                                                </span>
                                                                <span className="min-w-0">
                                                                    {title && (
                                                                        <>
                                                                            <strong className="font-semibold text-foreground">
                                                                                {
                                                                                    title
                                                                                }
                                                                            </strong>
                                                                            {
                                                                                ' — '
                                                                            }
                                                                        </>
                                                                    )}
                                                                    {body}
                                                                </span>
                                                            </li>
                                                        );
                                                    },
                                                )}
                                            </ul>
                                        )}
                                    {!isRichDescription &&
                                        !description.paragraphs.length &&
                                        !description.bullets.length && (
                                            <p className="text-sm text-muted-foreground">
                                                No description available.
                                            </p>
                                        )}
                                </TabPanel>

                                <TabPanel className="pt-5">
                                    <p className="mb-4 text-[11px] font-bold tracking-widest text-primary uppercase">
                                        Technical data
                                    </p>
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
                                        <div className="overflow-hidden rounded-xl border border-border bg-card">
                                            <table className="w-full table-fixed text-sm">
                                                <tbody className="divide-y divide-border/70">
                                                    {specRows.map((row, i) => (
                                                        <tr
                                                            key={i}
                                                            className="transition-colors hover:bg-muted/40"
                                                        >
                                                            <th
                                                                scope="row"
                                                                className="w-2/5 py-3.5 pr-4 pl-4 text-left align-top font-normal wrap-break-word text-muted-foreground sm:pl-5"
                                                            >
                                                                {row.label}
                                                            </th>
                                                            <td className="py-3.5 pr-4 align-top font-medium wrap-break-word text-foreground sm:pr-5">
                                                                {row.value}
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <p className="text-sm text-muted-foreground">
                                            No specifications available.
                                        </p>
                                    )}
                                </TabPanel>
                            </TabPanels>
                        </TabGroup>
                    </div>
                </div>
            </div>

            {/* Related products */}
            {(relatedProducts?.length ?? 0) >= 2 && (
                <div className="bg-white py-10 lg:pt-12 lg:pb-16">
                    <div className="container mx-auto max-w-screen-2xl px-3 sm:px-10">
                        <h3 className="mb-6 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                            Related Products
                        </h3>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                            {(relatedProducts ?? [])
                                .slice(1, 13)
                                .map((relProduct) => (
                                    <ProductCard
                                        key={relProduct.id}
                                        product={relProduct}
                                    />
                                ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductDetails;
