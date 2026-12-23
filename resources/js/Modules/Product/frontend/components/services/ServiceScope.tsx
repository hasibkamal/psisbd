import { Check, ChevronDown } from 'lucide-react';
import { useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import { useServiceReadMore } from '@/Modules/Product/frontend/composables/services/useServiceReadMore';
import type { ServiceContent } from '@/Modules/Product/frontend/types/services/service';

interface ServiceScopeProps {
    content: ServiceContent;
}

/** Scope items shown before "Show all". */
const VISIBLE_ITEMS = 8;

/**
 * The body of a service page, taken only from the service's own description: what it includes
 * as a checklist (long lists fold after a few items), then the rest of the description (clamped,
 * with "Read more" when it runs long). Nothing is shown when the description has neither.
 */
export default function ServiceScope({ content }: ServiceScopeProps) {
    const [showAll, setShowAll] = useState(false);
    const {
        target: bodyTarget,
        expanded: bodyExpanded,
        overflowing: bodyOverflowing,
        toggle: toggleBody,
    } = useServiceReadMore<HTMLDivElement>();

    if (content.scope.length === 0 && content.paragraphs.length === 0) {
        return null;
    }

    const items = showAll
        ? content.scope
        : content.scope.slice(0, VISIBLE_ITEMS);
    const foldable = content.scope.length > VISIBLE_ITEMS;

    return (
        <section
            aria-labelledby="service-scope"
            className="bg-background py-14 sm:py-16 lg:py-24"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div className="rounded-3xl bg-white p-6 ring-1 ring-gray-200/80 sm:p-8 lg:p-10">
                    <h2
                        id="service-scope"
                        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
                    >
                        {content.scope.length > 0
                            ? 'What’s included'
                            : 'About this service'}
                    </h2>

                    {content.scope.length > 0 && (
                        <>
                            <ul
                                id="service-scope-items"
                                className="mt-8 grid gap-3 sm:grid-cols-2"
                            >
                                {items.map((item, index) => (
                                    <li
                                        key={`${index}-${item}`}
                                        className="flex min-w-0 items-start gap-4 rounded-2xl bg-gray-50 p-4 ring-1 ring-gray-200/70 sm:p-5"
                                    >
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary text-white">
                                            <Check
                                                className="h-4.5 w-4.5"
                                                strokeWidth={2.5}
                                            />
                                        </span>
                                        <span className="min-w-0 pt-1.5 text-sm leading-relaxed font-medium wrap-break-word text-gray-900 sm:text-base">
                                            {item}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            {foldable && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowAll((value) => !value)
                                    }
                                    aria-expanded={showAll}
                                    aria-controls="service-scope-items"
                                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-electric-600"
                                >
                                    {showAll
                                        ? 'Show fewer'
                                        : `Show all ${content.scope.length}`}
                                    <ChevronDown
                                        className={cn(
                                            'h-4 w-4 transition-transform duration-300',
                                            showAll && 'rotate-180',
                                        )}
                                    />
                                </button>
                            )}
                        </>
                    )}

                    {content.paragraphs.length > 0 && (
                        <div
                            className={cn(
                                content.scope.length > 0 &&
                                    'mt-8 border-t border-gray-100 pt-8',
                                content.scope.length === 0 && 'mt-6',
                            )}
                        >
                            <div className="relative">
                                <div
                                    ref={bodyTarget}
                                    id="service-description"
                                    className={cn(
                                        'max-w-4xl space-y-4 text-base leading-relaxed wrap-break-word text-gray-600',
                                        !bodyExpanded &&
                                            'max-h-72 overflow-hidden',
                                    )}
                                >
                                    {content.paragraphs.map((block, index) =>
                                        block.heading ? (
                                            <h3
                                                key={`${index}-${block.text}`}
                                                className="pt-2 text-lg font-semibold text-gray-900"
                                            >
                                                {block.text}
                                            </h3>
                                        ) : (
                                            <p key={`${index}-${block.text}`}>
                                                {block.text}
                                            </p>
                                        ),
                                    )}
                                </div>
                                {bodyOverflowing && !bodyExpanded && (
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent"
                                    />
                                )}
                            </div>
                            {bodyOverflowing && (
                                <button
                                    type="button"
                                    onClick={toggleBody}
                                    aria-expanded={bodyExpanded}
                                    aria-controls="service-description"
                                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-electric-600"
                                >
                                    {bodyExpanded ? 'Show less' : 'Read more'}
                                    <ChevronDown
                                        className={cn(
                                            'h-4 w-4 transition-transform duration-300',
                                            bodyExpanded && 'rotate-180',
                                        )}
                                    />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
