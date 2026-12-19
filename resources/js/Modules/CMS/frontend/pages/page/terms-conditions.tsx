import { Head } from '@inertiajs/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

import PageBreadcrumb from '@/Modules/CMS/frontend/components/page/shared/PageBreadcrumb';
import TermsConditionsHero from '@/Modules/CMS/frontend/components/page/terms-conditions/TermsConditionsHero';
import TermsConditionsSection from '@/Modules/CMS/frontend/components/page/terms-conditions/TermsConditionsSection';
import TermsConditionsToc from '@/Modules/CMS/frontend/components/page/terms-conditions/TermsConditionsToc';
import { useActiveSection } from '@/Modules/CMS/frontend/composables/page/terms-conditions/useActiveSection';
import { isPlainClick } from '@/Modules/CMS/frontend/composables/page/terms-conditions/useScrollToSection';
import { useTermsConditions } from '@/Modules/CMS/frontend/composables/page/terms-conditions/useTermsConditions';

/**
 * How long the page must stay still before a tab's scroll counts as finished.
 * Browsers with a `scrollend` event report the end exactly, so there it is
 * only a fallback for when the page has nowhere to scroll.
 */
const SCROLL_IDLE_MS = 300;
const SCROLL_IDLE_WITH_SCROLLEND_MS = 1000;

export default function FrontendPageTermsConditions() {
    const { lastUpdated, summary, sections } = useTermsConditions();
    // The tab of the section the reader has scrolled to stays highlighted.
    const scrolledId = useActiveSection(sections.map((section) => section.id));
    const [pinnedId, setPinnedId] = useState<string | null>(null);
    const releasePinRef = useRef<(() => void) | null>(null);
    const activeId = pinnedId ?? scrolledId ?? sections[0].id;
    const panelId = useId();

    useEffect(() => () => releasePinRef.current?.(), []);

    // A tab scrolls down to its section. The chosen tab is held until the page
    // stops: otherwise the highlight steps through every section passed on the
    // way, and on phones the menu's title (one or two lines) changes height
    // mid-scroll and throws the landing off.
    const selectSection = useCallback((id: string) => {
        const section = document.getElementById(id);

        if (!section) {
            return;
        }

        releasePinRef.current?.();
        setPinnedId(id);
        // Keep Inertia's history state; only the hash changes.
        window.history.replaceState(window.history.state, '', `#${id}`);

        const idleMs =
            'onscrollend' in window
                ? SCROLL_IDLE_WITH_SCROLLEND_MS
                : SCROLL_IDLE_MS;
        let idleTimer = 0;
        let frame = 0;

        const release = () => {
            window.cancelAnimationFrame(frame);
            window.clearTimeout(idleTimer);
            window.removeEventListener('scroll', waitForStillness);
            window.removeEventListener('scrollend', release);
            releasePinRef.current = null;
            setPinnedId(null);
        };

        function waitForStillness() {
            window.clearTimeout(idleTimer);
            idleTimer = window.setTimeout(release, idleMs);
        }

        releasePinRef.current = release;

        // Scroll once the chosen title has rendered, so the target is final.
        frame = window.requestAnimationFrame(() => {
            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;

            window.addEventListener('scroll', waitForStillness, {
                passive: true,
            });
            window.addEventListener('scrollend', release);
            waitForStillness();
            // Each section's scroll margin keeps its heading clear of the sticky header.
            section.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start',
            });
        });
    }, []);

    // "Section 9" links in the copy scroll to that section, like the tabs do.
    const handleCrossReference = (event: MouseEvent<HTMLElement>) => {
        const link = (event.target as HTMLElement).closest<HTMLAnchorElement>(
            'a[href^="#"]',
        );

        if (!link || !isPlainClick(event)) {
            return;
        }

        event.preventDefault();
        selectSection(link.hash.slice(1));
    };

    return (
        <>
            <Head title="Terms & Conditions" />
            <div className="min-h-screen bg-background">
                <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
                    <PageBreadcrumb label="Terms & Conditions" />

                    <TermsConditionsHero
                        summary={summary}
                        lastUpdated={lastUpdated}
                    />

                    {/* `items-start` lets the tabs rail stick instead of stretching to the content's height */}
                    <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:mt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[17rem_minmax(0,1fr)] xl:gap-14">
                        <TermsConditionsToc
                            sections={sections}
                            activeId={activeId}
                            panelId={panelId}
                            onSelect={selectSection}
                        />

                        {/* The whole document: each section's English text, then its Bangla text */}
                        <article
                            id={panelId}
                            onClick={handleCrossReference}
                            className="min-w-0 rounded-sm border border-gray-200 bg-white"
                        >
                            {sections.map((section) => (
                                <TermsConditionsSection
                                    key={section.id}
                                    section={section}
                                />
                            ))}
                        </article>
                    </div>
                </div>
            </div>
        </>
    );
}
