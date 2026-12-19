import { useEffect, useRef } from 'react';

/**
 * Lets visitors drag, swipe or arrow-key the About industries filmstrip. The page-scroll slide
 * is a CSS scroll-driven animation on the inner track, so it stays on the compositor with no
 * scroll listeners. This hook moves an outer wrapper with the compositor-friendly `translate`
 * property. It runs only during a gesture. After one, the next page scroll eases the strip back
 * into step, so the two motions never add up past the end of the track.
 */
export function useIndustryStrip() {
    const viewportRef = useRef<HTMLDivElement>(null);
    const dragRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const viewport = viewportRef.current;
        const drag = dragRef.current;
        const track = trackRef.current;

        if (!viewport || !drag || !track) {
            return;
        }

        let offset = 0;
        let pending = 0;
        let frame = 0;
        let gesture: {
            x: number;
            start: number;
            min: number;
            max: number;
        } | null = null;

        const setOffset = (value: number) => {
            offset = value;
            drag.style.translate = `${value}px 0`;
        };

        const resync = () => setOffset(0);

        const armResync = () => {
            window.removeEventListener('scroll', resync);

            if (offset !== 0) {
                window.addEventListener('scroll', resync, {
                    once: true,
                    passive: true,
                });
            }
        };

        /** Offsets that keep the track filling the viewport, given where page scroll has slid it. */
        const bounds = () => {
            const rem = parseFloat(
                getComputedStyle(document.documentElement).fontSize,
            );
            // Matches the keyframe: the slide is capped at 40rem so phones don't race through the strip.
            const travel = Math.min(
                Math.max(viewport.clientWidth - track.offsetWidth, -40 * rem),
                0,
            );
            const progress = track
                .getAnimations()[0]
                ?.effect?.getComputedTiming().progress;
            const slid = typeof progress === 'number' ? progress * travel : 0;
            const full = Math.min(viewport.clientWidth - track.offsetWidth, 0);

            return { min: full - slid, max: -slid };
        };

        const clamp = (
            value: number,
            { min, max }: ReturnType<typeof bounds>,
        ) => Math.min(Math.max(value, min), max);

        const onPointerDown = (event: PointerEvent) => {
            if (event.button !== 0) {
                return;
            }

            gesture = { x: event.clientX, start: offset, ...bounds() };
            pending = offset;
            viewport.setPointerCapture(event.pointerId);
            viewport.dataset.dragging = 'true';
        };

        const onPointerMove = (event: PointerEvent) => {
            if (!gesture) {
                return;
            }

            // Coalesce pointer moves into one write per frame, always applying the latest position.
            pending = clamp(gesture.start + event.clientX - gesture.x, gesture);

            if (!frame) {
                frame = requestAnimationFrame(() => {
                    frame = 0;
                    setOffset(pending);
                });
            }
        };

        const onPointerEnd = () => {
            if (!gesture) {
                return;
            }

            gesture = null;
            cancelAnimationFrame(frame);
            frame = 0;
            setOffset(pending);
            delete viewport.dataset.dragging;
            armResync();
        };

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
                return;
            }

            event.preventDefault();
            const card = track.firstElementChild as HTMLElement | null;
            const step = (card?.offsetWidth ?? 240) + 16;
            setOffset(
                clamp(
                    offset + (event.key === 'ArrowLeft' ? step : -step),
                    bounds(),
                ),
            );
            armResync();
        };

        viewport.addEventListener('pointerdown', onPointerDown);
        viewport.addEventListener('pointermove', onPointerMove);
        viewport.addEventListener('pointerup', onPointerEnd);
        viewport.addEventListener('pointercancel', onPointerEnd);
        viewport.addEventListener('keydown', onKeyDown);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', resync);
            viewport.removeEventListener('pointerdown', onPointerDown);
            viewport.removeEventListener('pointermove', onPointerMove);
            viewport.removeEventListener('pointerup', onPointerEnd);
            viewport.removeEventListener('pointercancel', onPointerEnd);
            viewport.removeEventListener('keydown', onKeyDown);
        };
    }, []);

    return { viewportRef, dragRef, trackRef };
}
