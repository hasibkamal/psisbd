import { useCallback, useRef, useSyncExternalStore } from 'react';

/** Fired after a tab rewrites the hash, which `replaceState` does silently. */
const SECTION_SELECTED_EVENT = 'privacy-policy:section-selected';

function subscribe(onChange: () => void) {
    window.addEventListener('hashchange', onChange);
    window.addEventListener(SECTION_SELECTED_EVENT, onChange);

    return () => {
        window.removeEventListener('hashchange', onChange);
        window.removeEventListener(SECTION_SELECTED_EVENT, onChange);
    };
}

const getHash = () => window.location.hash.slice(1);

// The server never sees the hash, so it renders the first section.
const getServerHash = () => '';

/**
 * The section open in the tabbed policy view. The URL hash is the source of
 * truth, so a shared link such as `/privacy-policy#cookies` opens that section.
 */
export function useActiveSection(sectionIds: readonly string[]) {
    const hash = useSyncExternalStore(subscribe, getHash, getServerHash);
    const activeId = sectionIds.includes(hash) ? hash : (sectionIds[0] ?? null);
    const panelRef = useRef<HTMLElement>(null);

    const selectSection = useCallback((id: string) => {
        // Keep Inertia's history state; only the hash changes.
        window.history.replaceState(window.history.state, '', `#${id}`);
        window.dispatchEvent(new Event(SECTION_SELECTED_EVENT));

        // Wait a frame for the new section to render, then scroll to it. Below
        // `lg` the tabs sit above the content, so always take the reader down
        // to the section; on the desktop rail only scroll back up if the reader
        // had scrolled past the panel's top.
        requestAnimationFrame(() => {
            const panel = panelRef.current;

            if (!panel) {
                return;
            }

            const headerOffset =
                parseFloat(getComputedStyle(panel).scrollMarginTop) || 0;
            const panelTop = panel.getBoundingClientRect().top;
            const hasTabsRail = window.matchMedia('(min-width: 64rem)').matches;
            const isInPlace = hasTabsRail
                ? panelTop >= headerOffset
                : Math.abs(panelTop - headerOffset) < 1;

            if (isInPlace) {
                return;
            }

            const prefersReducedMotion = window.matchMedia(
                '(prefers-reduced-motion: reduce)',
            ).matches;

            panel.scrollIntoView({
                behavior: prefersReducedMotion ? 'auto' : 'smooth',
                block: 'start',
            });
        });
    }, []);

    return { activeId, selectSection, panelRef };
}
