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

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';
import type { HomeConsultation } from '@/Modules/CMS/frontend/types/home/home';

interface ConsultationsSectionProps {
    consultations: HomeConsultation[];
}

const CONSULTATIONS_URL = '/consultations';
const BOOKING_URL = '/contact';

/** Bento columns on desktop; used to fill the last row exactly. */
const BENTO_COLUMNS = 4;

/** Picks a fallback icon from keywords in the consultation name; first match wins. */
const CONSULTATION_ICONS: [RegExp, LucideIcon][] = [
    [/safety|hazard|compliance|risk/i, ShieldCheck],
    [/energy|power|efficien|electric/i, Zap],
    [/automation|plc|scada|feasibility|digital/i, Cpu],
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
 * Desktop bento: the first card takes a 2×2 block, the rest are 1×1, and a
 * booking tile closes the grid (2 wide). Any cells the last row would leave
 * empty are filled by widening the last regular cards.
 */
function bentoWideCount(count: number): number {
    const cells = 4 + (count - 1) + 2;
    const gap = (BENTO_COLUMNS - (cells % BENTO_COLUMNS)) % BENTO_COLUMNS;

    return Math.min(gap, Math.max(count - 1, 0));
}

function ConsultationCard({
    consultation,
    index,
    featured,
}: {
    consultation: HomeConsultation;
    index: number;
    featured: boolean;
}) {
    const [imageFailed, setImageFailed] = useState(false);
    const showImage = Boolean(consultation.image) && !imageFailed;

    return (
        <Link
            href={`${CONSULTATIONS_URL}/${consultation.slug}`}
            className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-primary-950 p-5 text-white shadow-lg shadow-primary-900/10 transition-shadow duration-300 outline-none hover:shadow-xl hover:shadow-primary-900/25 focus-visible:ring-2 focus-visible:ring-electric-400 focus-visible:ring-offset-2 sm:p-6"
        >
            {/* Media: the consultation image, or a branded blueprint panel. */}
            {showImage ? (
                <img
                    src={consultation.image ?? undefined}
                    alt=""
                    loading="lazy"
                    onError={() => setImageFailed(true)}
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-20 bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950"
                >
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_75%)] bg-[size:32px_32px]" />
                    <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-electric-500/25 blur-3xl transition-opacity duration-500 group-hover:opacity-70" />
                    {createElement(consultationIcon(consultation.name), {
                        strokeWidth: 0.9,
                        className: `absolute text-white/15 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6 ${
                            featured
                                ? 'top-8 right-8 h-40 w-40 sm:h-48 sm:w-48'
                                : 'top-6 right-6 h-24 w-24'
                        }`,
                    })}
                </div>
            )}

            {/* Legibility scrim for the text over the image. */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950/95 via-primary-950/50 to-primary-950/0"
            />

            {/* Top: index, featured tag, arrow */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold tabular-nums ring-1 ring-white/20 backdrop-blur-sm">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    {consultation.is_featured && (
                        <span className="rounded-full bg-electric-500 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-primary-950 uppercase">
                            Popular
                        </span>
                    )}
                </div>
                <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-electric-500 group-hover:text-primary-950 group-hover:ring-electric-400"
                >
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </span>
            </div>

            {/* Bottom: title + summary. Small cards reveal the summary on hover (mouse only). */}
            <div>
                <h3
                    className={`leading-snug font-semibold text-balance ${
                        featured ? 'text-2xl sm:text-3xl' : 'text-lg'
                    }`}
                >
                    {consultation.name}
                </h3>
                {consultation.summary &&
                    (featured ? (
                        <p className="mt-3 line-clamp-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                            {consultation.summary}
                        </p>
                    ) : (
                        <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-out pointer-fine:grid-rows-[0fr] pointer-fine:opacity-0 pointer-fine:group-hover:grid-rows-[1fr] pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:grid-rows-[1fr] pointer-fine:group-focus-visible:opacity-100">
                            <p className="overflow-hidden">
                                <span className="line-clamp-2 block pt-2 text-sm leading-relaxed text-white/75">
                                    {consultation.summary}
                                </span>
                            </p>
                        </div>
                    ))}
                <span
                    aria-hidden="true"
                    className="mt-4 block h-0.5 w-10 origin-left rounded-full bg-electric-400 transition-all duration-500 group-hover:w-20"
                />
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

    const count = consultations.length;
    const firstWideIndex = count - bentoWideCount(count);
    // On the 2-column tablet grid the booking tile fills a lone slot, or spans the row.
    const ctaFillsSlot = (count - 1) % 2 === 1;

    return (
        <section
            aria-labelledby="consultations-heading"
            className="bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div
                    ref={headingRef}
                    className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between ${revealClasses(headingVisible)}`}
                >
                    <div className="max-w-2xl">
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
                            Independent engineering assessments that show what
                            to fix, upgrade or automate, and what it will cost,
                            before you commit to a project.
                        </p>
                    </div>
                    <Link
                        href={CONSULTATIONS_URL}
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
                    >
                        View all consultations
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                <div
                    ref={gridRef}
                    className="mt-12 grid auto-rows-[18rem] grid-cols-1 gap-4 sm:auto-rows-[17rem] sm:grid-cols-2 lg:auto-rows-[16rem] lg:grid-cols-4 lg:gap-5"
                >
                    {consultations.map((consultation, index) => {
                        const featured = index === 0;
                        const wide = !featured && index >= firstWideIndex;

                        return (
                            <div
                                key={consultation.id}
                                style={{ transitionDelay: `${index * 80}ms` }}
                                className={`${featured ? 'sm:col-span-2 lg:row-span-2' : ''} ${wide ? 'lg:col-span-2' : ''} ${revealClasses(gridVisible)}`}
                            >
                                <ConsultationCard
                                    consultation={consultation}
                                    index={index}
                                    featured={featured}
                                />
                            </div>
                        );
                    })}

                    {/* Booking tile: closes the grid and routes anything not listed to a conversation. */}
                    <div
                        style={{ transitionDelay: `${count * 80}ms` }}
                        className={`lg:col-span-2 ${ctaFillsSlot ? '' : 'sm:col-span-2'} ${count === 1 ? 'lg:row-span-2' : ''} ${revealClasses(gridVisible)}`}
                    >
                        <Link
                            href={BOOKING_URL}
                            className="group relative isolate flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-electric-400 via-electric-500 to-electric-600 p-6 text-primary-950 shadow-lg shadow-electric-700/15 transition-shadow duration-300 outline-none hover:shadow-xl hover:shadow-electric-700/25 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:p-7"
                        >
                            <Lightbulb
                                aria-hidden="true"
                                strokeWidth={0.8}
                                className="absolute -right-8 -bottom-10 -z-10 h-48 w-48 text-primary-950/10 transition-transform duration-700 ease-out group-hover:-rotate-12"
                            />
                            <div>
                                <h3 className="text-xl font-semibold text-balance">
                                    Not sure which assessment you need?
                                </h3>
                                <p className="mt-2 max-w-sm text-sm leading-relaxed text-primary-950/75">
                                    Describe your plant and goals, and an
                                    engineer will recommend the right scope.
                                </p>
                            </div>
                            <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-primary-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-primary-800">
                                Book a consultation
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConsultationsSection;
