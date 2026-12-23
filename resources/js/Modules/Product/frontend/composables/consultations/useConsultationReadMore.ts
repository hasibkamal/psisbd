import { useEffect, useState } from 'react';

/**
 * Collapsible text for the consultation pages. Pass `target` as the element's ref, which clamps itself with
 * its own classes while `expanded` is false; `overflowing` says whether anything is hidden, so
 * the "Read more" button only appears when there is more to read. Re-measured on every resize.
 */
export function useConsultationReadMore<T extends HTMLElement>() {
    const [element, setElement] = useState<T | null>(null);
    const [expanded, setExpanded] = useState(false);
    const [overflowing, setOverflowing] = useState(false);

    useEffect(() => {
        // While expanded nothing is clamped, so keep the last answer for the "Show less" button.
        if (!element || expanded) {
            return;
        }

        const observer = new ResizeObserver(() =>
            setOverflowing(element.scrollHeight > element.clientHeight + 1),
        );
        observer.observe(element);

        return () => observer.disconnect();
    }, [element, expanded]);

    return {
        target: setElement,
        expanded,
        overflowing,
        toggle: () => setExpanded((value) => !value),
    };
}
