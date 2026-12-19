import { MoveHorizontal } from 'lucide-react';

import { useIndustryStrip } from '@/Modules/CMS/frontend/composables/page/about-us/useIndustryStrip';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsIndustriesProps = Pick<AboutUs, 'siteName' | 'industries'>;

/*
 * Both scroll effects are CSS scroll-driven animations on `translate`, so they run on the
 * compositor. The track slides by its overflow (capped at 40rem), and each photo pans a little
 * the other way inside its frame for depth. Browsers without scroll timelines, and reduced-motion
 * visitors, get a still strip they can still drag.
 */
const stripCss = `
.about-strip { view-timeline-name: --about-strip; }
.about-strip-drag { transition: translate 700ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.about-strip-viewport[data-dragging] .about-strip-drag { transition: none; }
@keyframes about-strip-slide {
    from { translate: 0 0; }
    to { translate: max(calc(100cqw - 100%), -40rem) 0; }
}
@keyframes about-strip-pan {
    from { translate: 6% 0; }
    to { translate: -6% 0; }
}
@supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
        .about-strip-track {
            animation: about-strip-slide linear both;
            animation-timeline: --about-strip;
            animation-range: cover 10% cover 90%;
        }
        .about-strip-photo {
            scale: 1.15;
            animation: about-strip-pan linear both;
            animation-timeline: --about-strip;
        }
    }
}
@media (prefers-reduced-motion: reduce) { .about-strip-drag { transition: none; } }
`;

/**
 * Industries as a staggered filmstrip, one card high and the next low, led by a charcoal intro
 * card. It slides with page scroll and can be dragged, swiped or moved with the arrow keys.
 */
export default function AboutUsIndustries({
    siteName,
    industries,
}: AboutUsIndustriesProps) {
    const { viewportRef, dragRef, trackRef } = useIndustryStrip();

    if (industries.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="about-industries"
            className="about-strip mt-16 sm:mt-20 lg:mt-32"
        >
            <style href="about-us-industry-strip" precedence="default">
                {stripCss}
            </style>

            {/* `overflow-clip` (not hidden) keeps this from becoming a scroll container, so the view timeline stays live */}
            <div
                ref={viewportRef}
                role="region"
                aria-labelledby="about-industries"
                tabIndex={0}
                className="about-strip-viewport @container relative cursor-grab touch-pan-y overflow-clip select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary data-dragging:cursor-grabbing"
            >
                <div ref={dragRef} className="about-strip-drag">
                    <ul
                        ref={trackRef}
                        className="about-strip-track flex w-max items-start gap-3 sm:gap-4"
                    >
                        <li className="flex aspect-3/4 w-48 shrink-0 flex-col justify-between bg-gray-900 p-5 sm:w-56 sm:p-6 lg:w-64">
                            <div>
                                <h2
                                    id="about-industries"
                                    className="text-lg leading-snug font-semibold tracking-tight text-white sm:text-xl"
                                >
                                    Where our products go to work
                                </h2>
                                <p className="mt-2 text-xs leading-relaxed text-gray-300 sm:mt-3 sm:text-sm">
                                    From factory floors to construction sites,
                                    the categories {siteName} is built to
                                    supply.
                                </p>
                            </div>
                            <p className="inline-flex items-center gap-2 font-mono text-[10px] tracking-wider text-primary uppercase sm:text-[11px]">
                                <MoveHorizontal className="size-4" />
                                Drag or swipe
                            </p>
                        </li>

                        {industries.map(({ id, name, image, alt }) => (
                            <li
                                key={id}
                                className="relative aspect-3/4 w-48 shrink-0 overflow-clip bg-gray-100 even:mt-10 sm:w-56 lg:w-64 lg:even:mt-16"
                            >
                                {image && (
                                    <img
                                        src={image}
                                        alt={alt}
                                        width={600}
                                        height={800}
                                        loading="lazy"
                                        decoding="async"
                                        draggable={false}
                                        className="about-strip-photo size-full object-cover"
                                    />
                                )}
                                <span
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-linear-to-t from-gray-950/90 via-gray-950/10 to-transparent"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-4">
                                    <span className="block h-0.5 w-6 bg-primary" />
                                    <h3 className="mt-2 text-sm leading-tight font-semibold text-white sm:text-base">
                                        {name}
                                    </h3>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Fade on the trailing edge hints that the strip continues */}
                <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-linear-to-l from-white to-transparent sm:w-20"
                />
            </div>
        </section>
    );
}
