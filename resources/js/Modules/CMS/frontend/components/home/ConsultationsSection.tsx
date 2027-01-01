import { Link } from '@inertiajs/react';
import {
    Activity,
    ArrowRight,
    ArrowUpRight,
    Boxes,
    Cpu,
    Lightbulb,
    Ruler,
    ShieldCheck,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';
import type { HomeConsultation } from '@/Modules/CMS/frontend/types/home/home';

interface ConsultationsSectionProps {
    consultations: HomeConsultation[];
}

const CONSULTATIONS_URL = '/consultations';
const BOOKING_URL = '/contact?topic=consultations';

/** Consultations shown as cards; the rest are named in the "view all" tile. */
const SHOWN = 4;

/** Names previewed in the "view all" tile. */
const PREVIEW_NAMES = 3;

/** Static photo for the intro tile (free stock photo, see the About page credits). */
const INTRO_IMAGE = '/images/about/technician-testing.webp';

/** Picks a fallback icon from keywords in the consultation name; first match wins. */
const CONSULTATION_ICONS: [RegExp, LucideIcon][] = [
    [/safety|hazard|compliance|risk|cyber/i, ShieldCheck],
    [/energy|power|efficien|electric/i, Zap],
    [/automation|plc|scada|feasibility|digital|network/i, Cpu],
    [/instrument|calibrat|measure/i, Ruler],
    [/maintenance|predict|reliab|condition/i, Activity],
    [/spare|inventory|stock|procure/i, Boxes],
];

function consultationIcon(name: string): LucideIcon {
    return (
        CONSULTATION_ICONS.find(([pattern]) => pattern.test(name))?.[1] ??
        Lightbulb
    );
}

/**
 * Desktop spans for the cards beside the intro tile (a 2×2 block), so fewer than four
 * consultations still fill it without holes.
 */
function cardSpan(index: number, count: number): string {
    if (count === 1) {
        return 'lg:col-span-2 lg:row-span-2';
    }

    if (count === 2 || (count === 3 && index === 2)) {
        return 'lg:col-span-2';
    }

    return '';
}

/** One consultation: its image (or a branded panel) with the name over it. */
function ConsultationCard({
    consultation,
}: {
    consultation: HomeConsultation;
}) {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(consultation.image) && !imageFailed;

    return (
        <Link
            href={`${CONSULTATIONS_URL}/${consultation.slug}`}
            className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-primary-950 p-5 text-white shadow-lg shadow-primary-900/10 transition-[box-shadow,transform] duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/25 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 active:translate-y-0 sm:p-6"
        >
            {showImage ? (
                <img
                    src={consultation.image ?? undefined}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 bg-linear-to-br from-primary-700 via-primary-800 to-primary-950"
                >
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top_right,black,transparent_75%)] bg-size-[32px_32px]" />
                    {createElement(consultationIcon(consultation.name), {
                        strokeWidth: 0.9,
                        className:
                            'absolute top-6 right-6 h-24 w-24 text-white/15 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6',
                    })}
                </div>
            )}

            {/* Legibility scrim for the text over the image. */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-primary-950/95 via-primary-950/45 to-primary-950/0"
            />

            <div className="flex items-start justify-between gap-3">
                {consultation.is_featured ? (
                    <span className="rounded-full bg-electric-500 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-primary-950 uppercase">
                        Popular
                    </span>
                ) : (
                    <span />
                )}
                <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-electric-500 group-hover:text-primary-950 group-hover:ring-electric-400"
                >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
            </div>

            <div>
                <h3 className="line-clamp-2 text-lg leading-snug font-semibold text-balance wrap-break-word">
                    {consultation.name}
                </h3>
                <span
                    aria-hidden="true"
                    className="mt-3 block h-0.5 w-10 rounded-full bg-electric-400 transition-all duration-500 group-hover:w-20"
                />
            </div>
        </Link>
    );
}

/** The static intro tile: a photo with what a consultation gives you written over it. */
function IntroTile() {
    return (
        <div className="relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-primary-950 p-6 text-white shadow-lg shadow-primary-900/10 sm:p-8">
            <img
                src={INTRO_IMAGE}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_center]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-primary-950 via-primary-950/60 to-primary-950/10"
            />

            <p className="text-xs font-semibold tracking-wider text-electric-300 uppercase">
                Why consult first
            </p>
            <h3 className="mt-3 max-w-lg text-2xl font-semibold text-balance sm:text-3xl">
                Know the right fix before you spend
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                Our engineers review your plant and hand you a clear report:
                what to fix, upgrade or automate, and in what order.
            </p>
            <span
                aria-hidden="true"
                className="mt-5 block h-0.5 w-16 rounded-full bg-electric-400"
            />
        </div>
    );
}

/** Teal tile: routes anyone unsure which consultation they need to a conversation. */
function BookingTile() {
    return (
        <Link
            href={BOOKING_URL}
            className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-electric-400 via-electric-500 to-electric-600 p-6 text-primary-950 shadow-lg shadow-electric-700/15 transition-[box-shadow,transform] duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-electric-700/25 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 active:translate-y-0 sm:p-7"
        >
            <Lightbulb
                aria-hidden="true"
                strokeWidth={0.8}
                className="absolute top-1/2 right-6 -z-10 hidden h-36 w-36 -translate-y-1/2 text-primary-950/10 transition-transform duration-700 ease-out group-hover:-rotate-12 xl:block"
            />
            <div>
                <h3 className="text-xl font-semibold text-balance sm:text-2xl">
                    Not sure which assessment you need?
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-primary-950/75">
                    Describe your plant and goals, and an engineer will
                    recommend the right scope.
                </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-primary-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-primary-800">
                Book a consultation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
        </Link>
    );
}

/**
 * Navy "view all" tile, the same size as the booking tile. Previews the names of consultations
 * not shown above; the whole tile is one link with a large arrow that reacts on hover and press.
 */
function ViewAllTile({ more }: { more: HomeConsultation[] }) {
    const preview = more.slice(0, PREVIEW_NAMES);

    return (
        <Link
            href={CONSULTATIONS_URL}
            className="group relative isolate flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-primary-950 p-6 text-white shadow-lg ring-1 shadow-primary-900/15 ring-white/5 transition-[box-shadow,transform] duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/30 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 active:translate-y-0 sm:p-7"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.08)_1px,transparent_0)] mask-[linear-gradient(to_left,black,transparent_80%)] bg-size-[22px_22px]"
            />
            <div
                aria-hidden="true"
                className="absolute -right-20 -bottom-24 -z-10 h-64 w-64 rounded-full bg-electric-500/20 blur-3xl transition-all duration-700 group-hover:-right-10 group-hover:bg-electric-500/35"
            />

            <div>
                <p className="text-xs font-semibold tracking-wider text-electric-300 uppercase">
                    Explore
                </p>
                <h3 className="mt-2 text-xl font-semibold text-balance sm:text-2xl">
                    View all consultations
                </h3>
                {preview.length > 0 ? (
                    <ul
                        className="mt-4 flex flex-wrap gap-2"
                        aria-label="Also available"
                    >
                        {preview.map((consultation) => (
                            <li
                                key={consultation.id}
                                className="max-w-full truncate rounded-full bg-white/8 px-3 py-1 text-xs font-medium text-white/80 ring-1 ring-white/15 transition-colors duration-300 group-hover:bg-white/12"
                            >
                                {consultation.name}
                            </li>
                        ))}
                        {more.length > preview.length && (
                            <li className="rounded-full px-1 py-1 text-xs font-semibold text-electric-300">
                                +{more.length - preview.length} more
                            </li>
                        )}
                    </ul>
                ) : (
                    <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/70">
                        Every study, audit and review we offer, in one place.
                    </p>
                )}
            </div>

            <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-semibold text-white/80 transition-colors group-hover:text-white">
                    Browse the full list
                </span>
                <span
                    aria-hidden="true"
                    className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-primary-950 shadow-lg shadow-black/20 transition-all duration-300 group-hover:scale-110 group-hover:bg-electric-400 group-active:scale-95"
                >
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
            </div>
        </Link>
    );
}

const ConsultationsSection = ({ consultations }: ConsultationsSectionProps) => {
    const [headingRef, headingVisible] = useRevealOnScroll();
    const [gridRef, gridVisible] = useRevealOnScroll({ threshold: 0.05 });

    if (consultations.length === 0) {
        return null;
    }

    const shown = consultations.slice(0, SHOWN);
    const more = consultations.slice(SHOWN);
    const delay = (step: number) => ({ transitionDelay: `${step * 80}ms` });

    return (
        <section
            aria-labelledby="consultations-heading"
            className="bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div
                    ref={headingRef}
                    className={cn('max-w-2xl', revealClasses(headingVisible))}
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
                        Consultations
                    </span>
                    <h2
                        id="consultations-heading"
                        className="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                    >
                        Expert advice before you invest
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                        Independent engineering assessments that show what to
                        fix, upgrade or automate, and what it will cost, before
                        you commit to a project.
                    </p>
                </div>

                <div ref={gridRef} className="mt-12 space-y-4 lg:space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:auto-rows-60 sm:grid-cols-2 lg:auto-rows-64 lg:grid-cols-4 lg:gap-5">
                        <div
                            style={delay(0)}
                            className={cn(
                                'sm:col-span-2 sm:row-span-2',
                                revealClasses(gridVisible),
                            )}
                        >
                            <IntroTile />
                        </div>

                        {shown.map((consultation, index) => (
                            <div
                                key={consultation.id}
                                style={delay(index + 1)}
                                className={cn(
                                    'h-60 sm:h-auto',
                                    cardSpan(index, shown.length),
                                    shown.length % 2 === 1 &&
                                        index === shown.length - 1 &&
                                        'sm:col-span-2',
                                    revealClasses(gridVisible),
                                )}
                            >
                                <ConsultationCard consultation={consultation} />
                            </div>
                        ))}
                    </div>

                    {/* Own grid so both tiles grow with their content and stay equal in height. */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
                        <div
                            style={delay(shown.length + 1)}
                            className={cn(
                                'min-h-60 lg:min-h-64',
                                revealClasses(gridVisible),
                            )}
                        >
                            <BookingTile />
                        </div>
                        <div
                            style={delay(shown.length + 2)}
                            className={cn(
                                'min-h-60 lg:min-h-64',
                                revealClasses(gridVisible),
                            )}
                        >
                            <ViewAllTile more={more} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConsultationsSection;
