import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { createElement, useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type {
    AboutUs,
    AboutUsFact,
    AboutUsScope,
    AboutUsScopeItem,
} from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsCapabilitiesProps = Pick<
    AboutUs,
    'story' | 'facts' | 'scopes' | 'scopeSummary' | 'images'
>;

const linkClass =
    'font-semibold text-primary underline decoration-primary/25 underline-offset-4 transition-colors hover:decoration-primary';

/** Value cell of a fact row: plain text, a single link, or a list of links. */
function FactValue({ fact }: { fact: AboutUsFact }) {
    if (fact.links) {
        return (
            <ul className="flex flex-wrap gap-2">
                {fact.links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="inline-flex items-center gap-1 rounded-full bg-primary/6 px-3 py-1 text-sm font-medium text-primary ring-1 ring-primary/10 transition-colors hover:bg-primary hover:text-white"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        );
    }

    if (fact.href && fact.external) {
        return (
            <a
                href={fact.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-start gap-1`}
            >
                {fact.value}
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="sr-only">(opens Google Maps)</span>
            </a>
        );
    }

    if (fact.href?.startsWith('/')) {
        return (
            <Link href={fact.href} className={linkClass}>
                {fact.value}
            </Link>
        );
    }

    if (fact.href) {
        return (
            <a href={fact.href} className={`${linkClass} wrap-anywhere`}>
                {fact.value}
            </a>
        );
    }

    return <span className="text-gray-900">{fact.value}</span>;
}

/**
 * One "What we do" card: the item's image (or a branded panel with the tab's icon), its name
 * and a short summary. Phones get a compact row; wider screens a stacked card.
 */
function ScopeCard({
    item,
    scope,
}: {
    item: AboutUsScopeItem;
    scope: AboutUsScope;
}) {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(item.image) && !imageFailed;

    return (
        <Link
            href={item.href}
            className="group flex h-full items-center gap-4 rounded-2xl bg-white p-3 ring-1 ring-gray-200/80 transition-[box-shadow,transform] duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/10 hover:ring-gray-200 focus-visible:ring-2 focus-visible:ring-electric-500 sm:flex-col sm:items-stretch sm:gap-0 sm:p-0"
        >
            <div className="relative isolate aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-linear-to-br from-primary-700 via-primary-800 to-primary-950 min-[400px]:w-24 sm:aspect-video sm:w-full sm:rounded-none sm:rounded-t-2xl">
                {showImage ? (
                    <img
                        src={item.image ?? undefined}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                        className={cn(
                            'h-full w-full transition-transform duration-700 ease-out group-hover:scale-105',
                            scope.containImages
                                ? 'bg-white object-contain p-1.5 sm:p-4'
                                : 'object-cover',
                        )}
                    />
                ) : (
                    <div
                        aria-hidden="true"
                        className="grid h-full w-full place-items-center"
                    >
                        {createElement(scope.Icon, {
                            strokeWidth: 1.2,
                            className:
                                'h-10 w-10 text-white/40 transition-transform duration-500 group-hover:scale-110 sm:h-14 sm:w-14',
                        })}
                    </div>
                )}
            </div>

            <div className="flex min-w-0 flex-1 flex-col sm:p-5">
                <h3 className="line-clamp-2 leading-snug font-semibold wrap-break-word text-gray-900 transition-colors group-hover:text-primary">
                    {item.name}
                </h3>
                {item.summary && (
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-gray-600">
                        {item.summary}
                    </p>
                )}
                <span className="mt-auto hidden items-center gap-1.5 pt-4 text-sm font-semibold text-primary sm:inline-flex">
                    {scope.cta}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
            </div>

            <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-gray-400 transition-[color,transform] duration-300 group-hover:translate-x-0.5 group-hover:text-primary sm:hidden"
            />
        </Link>
    );
}

/** Last tile of a tab: the link to the full list, with the live total. */
function SeeAllCard({ scope }: { scope: AboutUsScope }) {
    return (
        <Link
            href={scope.href}
            className="group relative isolate flex h-full min-h-24 items-center justify-between gap-4 overflow-hidden rounded-2xl bg-primary-950 p-5 text-white transition-[box-shadow,transform] duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/25 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 sm:flex-col sm:items-start sm:p-6"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.08)_1px,transparent_0)] mask-[linear-gradient(to_top_left,black,transparent_75%)] bg-size-[22px_22px]"
            />
            <div
                aria-hidden="true"
                className="absolute -right-16 -bottom-16 -z-10 h-48 w-48 rounded-full bg-electric-500/20 blur-3xl transition-colors duration-500 group-hover:bg-electric-500/35"
            />
            <div>
                <p className="text-xs font-semibold tracking-wider text-electric-300 uppercase">
                    See all
                </p>
                <p className="mt-1.5 text-lg leading-snug font-semibold text-balance">
                    All {scope.total.toLocaleString()} {scope.noun}
                </p>
            </div>
            <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-primary-950 transition-all duration-300 group-hover:scale-110 group-hover:bg-electric-400 group-active:scale-95 sm:self-end"
            >
                <ArrowRight className="h-5 w-5" />
            </span>
        </Link>
    );
}

/**
 * "Who we are": a site photo beside the story and a "Company at a glance" sheet of facts.
 * "What we do": tabs for services, consultations and equipment, each a grid of live cards
 * from the admin that open the item, ending with a link to the full list.
 */
export default function AboutUsCapabilities({
    story,
    facts,
    scopes,
    scopeSummary,
    images,
}: AboutUsCapabilitiesProps) {
    const [scopeId, setScopeId] = useState<AboutUsScope['id'] | null>(null);
    const scope = scopes.find((item) => item.id === scopeId) ?? scopes[0];

    // Arrow keys move between the tabs, as in a native tab strip.
    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
            return;
        }

        event.preventDefault();
        const index = scopes.findIndex((item) => item.id === scope?.id);
        const next =
            scopes[
                (index +
                    (event.key === 'ArrowRight' ? 1 : -1) +
                    scopes.length) %
                    scopes.length
            ];
        setScopeId(next.id);
        document.getElementById(`about-scope-tab-${next.id}`)?.focus();
    };

    return (
        <>
            {/* ── Who we are ── */}
            <section
                aria-labelledby="about-who"
                className="bg-background py-16 sm:py-20 lg:py-28"
            >
                <div className="mx-auto grid max-w-screen-2xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 xl:px-10">
                    <div className="lg:col-span-5">
                        <img
                            src={images.story.src}
                            alt={images.story.alt}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/3] w-full rounded-3xl object-cover object-top shadow-xl shadow-primary-950/10 sm:aspect-[16/10] lg:sticky lg:top-28 lg:aspect-[4/5]"
                        />
                    </div>

                    <div className="lg:col-span-7">
                        <p className="text-sm font-semibold tracking-wider text-electric-600 uppercase">
                            Who we are
                        </p>
                        <h2
                            id="about-who"
                            className="mt-3 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                        >
                            One team responsible from the first survey to the
                            last spare part
                        </h2>
                        <div className="mt-6 space-y-4 text-base leading-relaxed text-gray-600 sm:text-lg">
                            {story.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>

                        {/* Company at a glance: a datasheet of facts, only the ones that are set. */}
                        <div className="mt-10 overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200/80">
                            <div className="flex items-center gap-3 border-b border-gray-100 bg-gray-50/70 px-6 py-4 sm:px-8">
                                <FileText
                                    aria-hidden="true"
                                    className="h-5 w-5 text-primary"
                                />
                                <h3 className="text-sm font-semibold tracking-wider text-gray-900 uppercase">
                                    Company at a glance
                                </h3>
                            </div>
                            <dl className="divide-y divide-gray-100">
                                {facts.map((fact) => (
                                    <div
                                        key={fact.label}
                                        className="grid gap-1.5 px-6 py-4 sm:grid-cols-3 sm:gap-6 sm:px-8"
                                    >
                                        <dt className="text-sm text-gray-500">
                                            {fact.label}
                                        </dt>
                                        <dd className="text-sm leading-relaxed sm:col-span-2 sm:text-base">
                                            <FactValue fact={fact} />
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── What we do ── */}
            {scope && (
                <section
                    aria-labelledby="about-scope"
                    className="bg-white py-16 sm:py-20 lg:py-28"
                >
                    <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                            <div className="max-w-2xl">
                                <p className="text-sm font-semibold tracking-wider text-electric-600 uppercase">
                                    What we do
                                </p>
                                <h2
                                    id="about-scope"
                                    className="mt-3 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                                >
                                    Engineering, advice and equipment under one
                                    roof
                                </h2>
                                <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                                    {scopeSummary}
                                </p>
                            </div>

                            {scopes.length > 1 && (
                                <div
                                    role="tablist"
                                    aria-label="What we do"
                                    className="grid auto-cols-fr grid-flow-col self-stretch rounded-full bg-gray-100 p-1 sm:inline-grid sm:self-start lg:self-auto"
                                >
                                    {scopes.map((item) => {
                                        const active = item.id === scope.id;

                                        return (
                                            <button
                                                key={item.id}
                                                id={`about-scope-tab-${item.id}`}
                                                type="button"
                                                role="tab"
                                                aria-selected={active}
                                                aria-controls="about-scope-panel"
                                                tabIndex={active ? 0 : -1}
                                                onClick={() =>
                                                    setScopeId(item.id)
                                                }
                                                onKeyDown={onTabKeyDown}
                                                className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-2 text-[0.8125rem] font-semibold transition-all duration-300 sm:px-5 sm:text-sm ${
                                                    active
                                                        ? 'bg-primary text-white shadow-md shadow-primary/20'
                                                        : 'text-gray-600 hover:text-primary'
                                                }`}
                                            >
                                                {item.label}
                                                <span
                                                    className={`hidden rounded-full px-2 py-0.5 text-xs tabular-nums sm:inline ${
                                                        active
                                                            ? 'bg-white/15'
                                                            : 'bg-white text-gray-500'
                                                    }`}
                                                >
                                                    {item.total.toLocaleString()}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        <ul
                            key={scope.id}
                            id="about-scope-panel"
                            role={scopes.length > 1 ? 'tabpanel' : undefined}
                            aria-labelledby={
                                scopes.length > 1
                                    ? `about-scope-tab-${scope.id}`
                                    : undefined
                            }
                            className="mt-10 grid animate-in gap-3 duration-500 fade-in sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:gap-5"
                        >
                            {scope.items.map((item) => (
                                <li key={item.id}>
                                    <ScopeCard item={item} scope={scope} />
                                </li>
                            ))}
                            <li>
                                <SeeAllCard scope={scope} />
                            </li>
                        </ul>
                    </div>
                </section>
            )}
        </>
    );
}
