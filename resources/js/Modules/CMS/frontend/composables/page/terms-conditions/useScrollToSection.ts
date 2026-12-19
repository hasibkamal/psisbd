import { useCallback } from 'react';
import type { MouseEvent } from 'react';

/** A primary-button click with no modifier key (not "open in new tab"). */
export function isPlainClick(event: MouseEvent): boolean {
    return (
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
    );
}

/**
 * Click handler for in-page section links: smooth-scrolls to the section
 * (instant for reduced-motion users) and updates the hash without adding a
 * history entry. Modified clicks and missing targets fall through to the browser.
 */
export function useScrollToSection() {
    return useCallback((event: MouseEvent<HTMLAnchorElement>, id: string) => {
        const target = document.getElementById(id);

        if (
            !target ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        event.preventDefault();

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        target.scrollIntoView({
            behavior: prefersReducedMotion ? 'auto' : 'smooth',
            block: 'start',
        });
        // Keep Inertia's history state; only the hash changes.
        window.history.replaceState(window.history.state, '', `#${id}`);
    }, []);
}
