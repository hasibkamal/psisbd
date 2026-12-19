import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import type { TermsConditionsSection } from '@/Modules/CMS/frontend/types/page/terms-conditions/terms-conditions';

interface TermsConditionsTocProps {
    sections: TermsConditionsSection[];
    activeId: string;
    /** Id of the panel the tabs control. */
    panelId: string;
    onSelect: (id: string) => void;
}

function TocTabs({
    sections,
    activeId,
    panelId,
    onSelect,
}: TermsConditionsTocProps) {
    const listRef = useRef<HTMLDivElement>(null);
    const [indicator, setIndicator] = useState<{
        top: number;
        height: number;
    } | null>(null);

    // One shared highlight slides to the active tab. Re-measured on resize too,
    // because titles re-wrap and change row heights as the rail narrows.
    useLayoutEffect(() => {
        const list = listRef.current;

        if (!list) {
            return;
        }

        const measure = () => {
            const activeTab = list.querySelector<HTMLElement>(
                '[role="tab"][aria-selected="true"]',
            );

            setIndicator(
                activeTab
                    ? {
                          top: activeTab.offsetTop,
                          height: activeTab.offsetHeight,
                      }
                    : null,
            );
        };

        measure();

        const observer = new ResizeObserver(measure);
        observer.observe(list);

        return () => observer.disconnect();
    }, [activeId]);

    // When there are more tabs than the rail can show, it scrolls on its own:
    // keep the active tab in view by scrolling only the rail, never the page.
    useEffect(() => {
        const rail = listRef.current?.parentElement;
        const activeTab = listRef.current?.querySelector<HTMLElement>(
            '[role="tab"][aria-selected="true"]',
        );

        if (!rail || !activeTab || rail.scrollHeight <= rail.clientHeight) {
            return;
        }

        const railBox = rail.getBoundingClientRect();
        const tabBox = activeTab.getBoundingClientRect();

        if (tabBox.top < railBox.top) {
            rail.scrollBy({ top: tabBox.top - railBox.top - 8 });
        } else if (tabBox.bottom > railBox.bottom) {
            rail.scrollBy({ top: tabBox.bottom - railBox.bottom + 8 });
        }
    }, [activeId]);

    // Arrow keys move to the next or previous tab and open it; Home and End
    // jump to the first and last (the WAI-ARIA tabs pattern).
    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const lastIndex = sections.length - 1;
        const currentIndex = sections.findIndex(({ id }) => id === activeId);
        let nextIndex: number;

        switch (event.key) {
            case 'ArrowDown':
                nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
                break;
            case 'ArrowUp':
                nextIndex = currentIndex <= 0 ? lastIndex : currentIndex - 1;
                break;
            case 'Home':
                nextIndex = 0;
                break;
            case 'End':
                nextIndex = lastIndex;
                break;
            default:
                return;
        }

        event.preventDefault();

        const nextId = sections[nextIndex].id;
        onSelect(nextId);
        listRef.current
            ?.querySelector<HTMLButtonElement>(`[data-section="${nextId}"]`)
            ?.focus();
    };

    return (
        <div ref={listRef} className="relative">
            {indicator && (
                <span
                    aria-hidden="true"
                    style={{
                        transform: `translateY(${indicator.top}px)`,
                        height: indicator.height,
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 bg-primary/8 transition-[transform,height] duration-300 ease-out before:absolute before:inset-y-0 before:left-0 before:w-0.5 before:bg-primary motion-reduce:transition-none"
                />
            )}

            <div
                role="tablist"
                aria-orientation="vertical"
                aria-label="Terms and conditions sections"
                onKeyDown={handleKeyDown}
                className="space-y-0.5"
            >
                {sections.map(({ id, title }) => {
                    const isActive = id === activeId;

                    return (
                        <button
                            key={id}
                            type="button"
                            role="tab"
                            data-section={id}
                            aria-selected={isActive}
                            aria-controls={panelId}
                            tabIndex={isActive ? 0 : -1}
                            onClick={() => onSelect(id)}
                            className={cn(
                                'relative block w-full cursor-pointer py-2 pr-3 pl-4 text-left text-sm transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none',
                                isActive
                                    ? 'font-medium text-gray-900'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900',
                            )}
                        >
                            {title}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

const panelClass = 'rounded-sm border border-gray-200 bg-white';
const panelLabelClass =
    'text-[11px] font-semibold tracking-[0.14em] text-gray-500 uppercase';

/**
 * Below `lg`: an accordion of tabs; choosing one scrolls down to its content
 * while the list stays open above it, closing only from its own toggle.
 * From `lg`: a sticky tabs rail.
 */
export default function TermsConditionsToc({
    sections,
    activeId,
    panelId,
    onSelect,
}: TermsConditionsTocProps) {
    const [isOpen, setIsOpen] = useState(false);
    const listId = useId();
    const activeTitle = sections.find(({ id }) => id === activeId)?.title;

    return (
        <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-36">
            <div className={cn(panelClass, 'lg:hidden')}>
                <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => setIsOpen((open) => !open)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none"
                >
                    <span className="min-w-0">
                        <span className={cn(panelLabelClass, 'block')}>
                            On this page
                        </span>
                        <span className="mt-0.5 block text-sm font-medium text-gray-900">
                            {activeTitle}
                        </span>
                    </span>
                    <ChevronDown
                        aria-hidden="true"
                        className={cn(
                            'size-4 shrink-0 text-gray-500 transition-transform duration-200',
                            isOpen && 'rotate-180',
                        )}
                    />
                </button>
                {isOpen && (
                    <div id={listId} className="border-t border-gray-200 p-2">
                        <TocTabs
                            sections={sections}
                            activeId={activeId}
                            panelId={panelId}
                            onSelect={onSelect}
                        />
                    </div>
                )}
            </div>

            <div className={cn(panelClass, 'hidden lg:block')}>
                <p
                    className={cn(
                        panelLabelClass,
                        'border-b border-gray-200 px-5 py-3.5',
                    )}
                >
                    On this page
                </p>
                {/* Scrolls on its own if a short viewport can't fit the whole sticky panel */}
                <div className="max-h-[calc(100vh-14rem)] overflow-y-auto p-2">
                    <TocTabs
                        sections={sections}
                        activeId={activeId}
                        panelId={panelId}
                        onSelect={onSelect}
                    />
                </div>
            </div>
        </nav>
    );
}
