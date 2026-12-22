import { Link } from '@inertiajs/react';
import { ArrowRight, ArrowUpRight, ChevronDown, FileText } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import { createElement, useState } from 'react';

import type {
    AboutUs,
    AboutUsFact,
    AboutUsScope,
    AboutUsScopeGroup,
} from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsCapabilitiesProps = Pick<
    AboutUs,
    'story' | 'facts' | 'scopes' | 'images'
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

/** Detail of one scope group: the full item list. */
function GroupDetail({ group }: { group: AboutUsScopeGroup }) {
    return (
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {group.items.map((item) => (
                <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-gray-700 sm:text-base"
                >
                    <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-500"
                    />
                    {item}
                </li>
            ))}
        </ul>
    );
}

/**
 * "Who we are": a site photo beside the story and a "Company at a glance" sheet of facts.
 * "What we cover": the full scope as an index. Desktop shows the list beside a detail panel;
 * phones expand the chosen group in place, so nothing becomes a wall of text.
 */
export default function AboutUsCapabilities({
    story,
    facts,
    scopes,
    images,
}: AboutUsCapabilitiesProps) {
    const [scopeId, setScopeId] = useState<AboutUsScope['id']>('services');
    const [openIds, setOpenIds] = useState<Record<string, string>>({});

    const scope = scopes.find((item) => item.id === scopeId) ?? scopes[0];
    const activeId = openIds[scope.id] ?? scope.groups[0]?.id;
    const activeGroup =
        scope.groups.find((group) => group.id === activeId) ?? scope.groups[0];

    const selectScope = (id: AboutUsScope['id']) => setScopeId(id);
    const openGroup = (id: string) =>
        setOpenIds((current) => ({ ...current, [scope.id]: id }));

    // Arrow keys move between the two tabs, as in a native tab strip.
    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') {
            return;
        }

        event.preventDefault();
        const index = scopes.findIndex((item) => item.id === scopeId);
        const next =
            scopes[
                (index +
                    (event.key === 'ArrowRight' ? 1 : -1) +
                    scopes.length) %
                    scopes.length
            ];
        selectScope(next.id);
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

            {/* ── What we cover ── */}
            <section
                aria-labelledby="about-scope"
                className="bg-white py-16 sm:py-20 lg:py-28"
            >
                <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                        <div className="max-w-2xl">
                            <p className="text-sm font-semibold tracking-wider text-electric-600 uppercase">
                                What we cover
                            </p>
                            <h2
                                id="about-scope"
                                className="mt-3 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                            >
                                Our scope of work
                            </h2>
                            <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                                {scope.summary}
                            </p>
                        </div>

                        <div
                            role="tablist"
                            aria-label="Scope of work"
                            className="grid grid-cols-2 self-stretch rounded-full bg-gray-100 p-1 sm:inline-grid sm:self-start lg:self-auto"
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
                                        onClick={() => selectScope(item.id)}
                                        onKeyDown={onTabKeyDown}
                                        className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold transition-all duration-300 sm:px-5 ${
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
                                            {item.groups.length}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div
                        id="about-scope-panel"
                        role="tabpanel"
                        aria-labelledby={`about-scope-tab-${scope.id}`}
                        className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10"
                    >
                        {/* Index of groups. On phones the open group expands in place. */}
                        <ul
                            key={scope.id}
                            className="animate-in divide-y divide-gray-100 overflow-hidden rounded-3xl ring-1 ring-gray-200/80 duration-500 fade-in lg:col-span-5"
                        >
                            {scope.groups.map((group) => {
                                const open = group.id === activeGroup?.id;
                                const detailId = `about-scope-${scope.id}-${group.id}`;

                                return (
                                    <li key={group.id}>
                                        <button
                                            type="button"
                                            onClick={() => openGroup(group.id)}
                                            aria-expanded={open}
                                            aria-controls={detailId}
                                            className={`group relative flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors sm:px-6 ${
                                                open
                                                    ? 'bg-primary/[0.04]'
                                                    : 'hover:bg-gray-50'
                                            }`}
                                        >
                                            <span
                                                aria-hidden="true"
                                                className={`absolute inset-y-0 left-0 w-1 bg-electric-500 transition-opacity ${
                                                    open
                                                        ? 'opacity-100'
                                                        : 'opacity-0'
                                                }`}
                                            />
                                            <span
                                                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                                                    open
                                                        ? 'bg-primary text-white'
                                                        : 'bg-gray-100 text-primary group-hover:bg-white group-hover:ring-1 group-hover:ring-gray-200'
                                                }`}
                                            >
                                                {createElement(group.Icon, {
                                                    className: 'h-5 w-5',
                                                    strokeWidth: 1.8,
                                                })}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-xs font-semibold text-gray-400 tabular-nums">
                                                    {scope.id === 'services'
                                                        ? `Service ${group.code}`
                                                        : `Range ${group.code}`}
                                                </span>
                                                <span
                                                    className={`block leading-snug font-semibold ${
                                                        open
                                                            ? 'text-primary'
                                                            : 'text-gray-900'
                                                    }`}
                                                >
                                                    {group.title}
                                                </span>
                                            </span>
                                            <ChevronDown
                                                aria-hidden="true"
                                                className={`h-5 w-5 shrink-0 text-gray-400 transition-transform duration-300 lg:-rotate-90 ${
                                                    open
                                                        ? 'rotate-180 text-primary lg:rotate-0 lg:opacity-0'
                                                        : ''
                                                }`}
                                            />
                                        </button>

                                        {/* Phones and tablets: the detail opens under its row. */}
                                        {open && (
                                            <div
                                                id={detailId}
                                                className="animate-in px-5 pt-1 pb-6 duration-300 fade-in sm:px-6 sm:pl-20 lg:hidden"
                                            >
                                                <GroupDetail group={group} />
                                            </div>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Desktop: detail panel beside the index. */}
                        {activeGroup && (
                            <div className="hidden lg:col-span-7 lg:block">
                                <div className="sticky top-28 overflow-hidden rounded-3xl bg-gray-50 ring-1 ring-gray-200/80">
                                    <div className="relative">
                                        <img
                                            key={scope.image.src}
                                            src={scope.image.src}
                                            alt={scope.image.alt}
                                            loading="lazy"
                                            decoding="async"
                                            className="aspect-[21/9] w-full animate-in object-cover duration-500 fade-in"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-gradient-to-t from-primary-950/80 via-primary-950/20 to-transparent"
                                        />
                                        <p className="absolute bottom-5 left-8 text-sm font-semibold text-white/80">
                                            {scope.label}
                                        </p>
                                    </div>

                                    <div
                                        key={activeGroup.id}
                                        className="animate-in p-8 duration-300 fade-in slide-in-from-bottom-1 xl:p-10"
                                    >
                                        <div className="flex items-start gap-4">
                                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary text-white">
                                                {createElement(
                                                    activeGroup.Icon,
                                                    {
                                                        className: 'h-6 w-6',
                                                        strokeWidth: 1.7,
                                                    },
                                                )}
                                            </span>
                                            <div>
                                                <p className="text-sm font-semibold text-electric-600 tabular-nums">
                                                    {scope.id === 'services'
                                                        ? `Service ${activeGroup.code}`
                                                        : `Range ${activeGroup.code}`}
                                                </p>
                                                <h3 className="mt-0.5 text-2xl font-bold tracking-tight text-gray-900">
                                                    {activeGroup.title}
                                                </h3>
                                            </div>
                                        </div>

                                        <div className="mt-7">
                                            <GroupDetail group={activeGroup} />
                                        </div>

                                        <Link
                                            href={scope.cta.href}
                                            className="group mt-9 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-700"
                                        >
                                            {scope.cta.label}
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Phones and tablets: one link to the full list below the index. */}
                    <Link
                        href={scope.cta.href}
                        className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-700 lg:hidden"
                    >
                        {scope.cta.label}
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </section>
        </>
    );
}
