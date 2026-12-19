import { useEffect, useState } from 'react';

/**
 * Tracks which section the reader is in: the last one whose top has scrolled
 * above `offset` pixels from the viewport top (just below the sticky header).
 * Measured on a rAF-throttled scroll listener, the same pattern StickySidebar
 * uses.
 */
export function useActiveSection(
    sectionIds: readonly string[],
    offset = 200,
): string | null {
    // Joined so a fresh array with the same ids doesn't resubscribe every render.
    const idsKey = sectionIds.join(' ');
    const [activeId, setActiveId] = useState<string | null>(
        sectionIds[0] ?? null,
    );

    useEffect(() => {
        const ids = idsKey.split(' ').filter(Boolean);
        let frame = 0;

        const measure = () => {
            frame = 0;
            let current = ids[0] ?? null;

            for (const id of ids) {
                const section = document.getElementById(id);

                if (section && section.getBoundingClientRect().top <= offset) {
                    current = id;
                }
            }

            setActiveId(current);
        };

        const onScrollOrResize = () => {
            if (frame) {
                return;
            }

            frame = requestAnimationFrame(measure);
        };

        measure();
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize);

        return () => {
            if (frame) {
                cancelAnimationFrame(frame);
            }

            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [idsKey, offset]);

    return activeId;
}
