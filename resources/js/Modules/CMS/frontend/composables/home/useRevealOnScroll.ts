import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

interface RevealOptions {
    /** Fraction of the element that must be visible before it reveals. */
    threshold?: number;
    /** Grows/shrinks the viewport box; a negative bottom margin reveals a little after the edge is crossed. */
    rootMargin?: string;
}

/**
 * Reveals an element the first time it scrolls into view, then stops observing.
 * Returns `[ref, isVisible]`; pair `isVisible` with `revealClasses()`.
 *
 * Without IntersectionObserver, or when the visitor prefers reduced motion,
 * the element is visible straight away.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>({
    threshold = 0.15,
    rootMargin = '0px 0px -8% 0px',
}: RevealOptions = {}): readonly [RefObject<T | null>, boolean] {
    const ref = useRef<T>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;

        if (!element) {
            return;
        }

        const prefersReducedMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)',
        ).matches;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsVisible(true);

            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    return [ref, isVisible] as const;
}

/** Shared fade-up transition classes for revealed blocks. */
export function revealClasses(isVisible: boolean): string {
    return [
        'transition-all duration-700 ease-out motion-reduce:transition-none',
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
    ].join(' ');
}
