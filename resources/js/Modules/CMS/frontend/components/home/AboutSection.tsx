import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Globe,
    Headset,
    MessagesSquare,
    Package,
    PlugZap,
    ShieldCheck,
    Truck,
    Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';

interface AboutSectionProps {
    /** The admin's company description; a default introduction is shown until one is saved. */
    description?: string | null;
}

const DEFAULT_DESCRIPTION =
    'Power Strike Industrial Solution is an engineering company serving factories, commercial buildings and infrastructure projects. We supply the electrical, instrumentation and automation equipment your plant runs on, and our engineers install, commission and maintain it, so one team stays accountable from the first specification to years of reliable operation.';

const STRENGTHS: { title: string; text: string; Icon: LucideIcon }[] = [
    {
        title: 'Safety-first engineering',
        text: 'Safety inspections, protection relay testing and preventive maintenance built into every job.',
        Icon: ShieldCheck,
    },
    {
        title: 'Original OEM equipment',
        text: 'Internationally recognised brands, original spare parts and complete system packages.',
        Icon: Package,
    },
    {
        title: 'Local & international sourcing',
        text: 'Project-specific procurement, selected against your technical specifications.',
        Icon: Globe,
    },
    {
        title: 'Support after handover',
        text: 'Breakdown troubleshooting, root cause analysis and shutdown support when you need it.',
        Icon: Headset,
    },
];

const STEPS: { title: string; text: string; Icon: LucideIcon }[] = [
    {
        title: 'Consultancy',
        text: 'Site survey, load study and clear technical advice before you invest.',
        Icon: MessagesSquare,
    },
    {
        title: 'Supply & Procurement',
        text: 'Genuine equipment matched to your specification, sourced locally or internationally.',
        Icon: Truck,
    },
    {
        title: 'Installation, Testing & Commissioning',
        text: 'Installed, tested and commissioned by our own engineers.',
        Icon: PlugZap,
    },
    {
        title: 'Maintenance & Operation',
        text: 'Preventive maintenance and operating support that keep your plant running.',
        Icon: Wrench,
    },
];

/** How long the strand takes to draw past one step, in ms. */
const STEP_DRAW_MS = 500;

/** One light pulse travels the whole strand, one step at a time, in this many seconds. */
const PULSE_SECONDS = 9;

const PULSE_KEYFRAMES = `@keyframes dna-pulse {
    0% { mask-position: 0 -50%; }
    ${100 / STEPS.length}%, 100% { mask-position: 0 150%; }
}`;

/*
 * Each step draws one full turn of the helix in a 56 × 100 box that stretches to the step's
 * height, so turns always join up and the strands always cross behind the step's icon.
 */
const strandX = (y: number, side: 1 | -1) =>
    28 - side * 25 * Math.sin((y / 100) * 2 * Math.PI);

const strandPath = (from: number, to: number, side: 1 | -1) =>
    Array.from({ length: 26 }, (_, i) => {
        const y = from + ((to - from) * i) / 25;

        return `${i ? 'L' : 'M'}${strandX(y, side).toFixed(2)} ${y.toFixed(2)}`;
    }).join(' ');

/** Halves of each strand that pass behind / in front, which is what makes it read as a twist. */
const BACK = [
    { d: strandPath(25, 75, 1), className: 'stroke-electric-400' },
    { d: strandPath(0, 25, -1), className: 'stroke-primary-300' },
    { d: strandPath(75, 100, -1), className: 'stroke-primary-300' },
];
const FRONT = [
    { d: strandPath(0, 25, 1), className: 'stroke-electric-400' },
    { d: strandPath(75, 100, 1), className: 'stroke-electric-400' },
    { d: strandPath(25, 75, -1), className: 'stroke-primary-300' },
];
const RUNGS = [18, 26, 34, 42, 58, 66, 74, 82];

const AboutSection = ({ description }: AboutSectionProps) => {
    const [introRef, introVisible] = useRevealOnScroll();
    const [processRef, processVisible] = useRevealOnScroll();

    return (
        <section
            aria-labelledby="about-heading"
            className="bg-white py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto grid max-w-screen-2xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 xl:px-10">
                {/* Who we are + why us */}
                <div
                    ref={introRef}
                    className={`lg:col-span-7 ${revealClasses(introVisible)}`}
                >
                    <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
                        About Power Strike
                    </span>
                    <h2
                        id="about-heading"
                        className="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                    >
                        One partner for supply, service, consultancy and
                        installation
                    </h2>
                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                        {description || DEFAULT_DESCRIPTION}
                    </p>

                    <ul className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                        {STRENGTHS.map(({ title, text, Icon }, index) => (
                            <li
                                key={title}
                                style={{
                                    transitionDelay: `${150 + index * 90}ms`,
                                }}
                                className={`flex gap-4 ${revealClasses(introVisible)}`}
                            >
                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-electric-50 text-electric-700 ring-1 ring-electric-200/70">
                                    <Icon
                                        className="h-5 w-5"
                                        strokeWidth={1.9}
                                    />
                                </span>
                                <span>
                                    <span className="block font-semibold text-gray-900">
                                        {title}
                                    </span>
                                    <span className="mt-1 block text-sm leading-relaxed text-gray-600">
                                        {text}
                                    </span>
                                </span>
                            </li>
                        ))}
                    </ul>

                    <Link
                        href="/about"
                        className="group mt-10 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                    >
                        More about us
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                {/* How we work */}
                <div
                    ref={processRef}
                    className={`lg:col-span-5 ${revealClasses(processVisible)}`}
                >
                    <div className="relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-7 text-white shadow-2xl shadow-primary-950/20 sm:p-10">
                        <div
                            aria-hidden="true"
                            className="absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-electric-500/25 blur-[90px]"
                        />
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 bg-[radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[size:18px_18px]"
                        />

                        <h3 className="text-sm font-semibold tracking-wider text-electric-300 uppercase">
                            How we work
                        </h3>
                        <p className="mt-2 text-xl font-semibold sm:text-2xl">
                            From first survey to long-term support
                        </p>

                        <style>{PULSE_KEYFRAMES}</style>
                        <ol className="mt-8">
                            {STEPS.map(({ title, text, Icon }, index) => {
                                const isLast = index === STEPS.length - 1;
                                const delay = {
                                    transitionDelay: `${200 + index * STEP_DRAW_MS}ms`,
                                };

                                return (
                                    <li
                                        key={title}
                                        className={`relative flex min-h-24 gap-5 sm:gap-6 ${isLast ? '' : 'pb-7'}`}
                                    >
                                        {/* This step's turn of the strand, from its icon to the next one. */}
                                        <div
                                            aria-hidden="true"
                                            style={{
                                                ...delay,
                                                transitionDuration: `${STEP_DRAW_MS}ms`,
                                            }}
                                            className={`absolute top-4.5 left-0 w-12 transition-[clip-path] ease-linear motion-reduce:transition-none ${isLast ? 'bottom-0 [mask-image:linear-gradient(to_bottom,black_35%,transparent)]' : '-bottom-4.5'} ${processVisible ? '[clip-path:inset(0_0_0_0)]' : '[clip-path:inset(0_0_100%_0)]'}`}
                                        >
                                            <svg
                                                viewBox="0 0 56 100"
                                                preserveAspectRatio="none"
                                                fill="none"
                                                className="h-full w-full [&_path]:[vector-effect:non-scaling-stroke]"
                                            >
                                                {BACK.map((strand) => (
                                                    <path
                                                        key={strand.d}
                                                        {...strand}
                                                        strokeWidth={2}
                                                        opacity={0.45}
                                                    />
                                                ))}
                                                {RUNGS.map((y) => (
                                                    <g key={y} opacity={0.5}>
                                                        <path
                                                            d={`M${strandX(y, 1).toFixed(2)} ${y}H28`}
                                                            className="stroke-electric-400"
                                                            strokeWidth={1.5}
                                                        />
                                                        <path
                                                            d={`M28 ${y}H${strandX(y, -1).toFixed(2)}`}
                                                            className="stroke-primary-300"
                                                            strokeWidth={1.5}
                                                        />
                                                    </g>
                                                ))}
                                                {FRONT.map((strand) => (
                                                    <path
                                                        key={strand.d}
                                                        {...strand}
                                                        strokeWidth={3}
                                                    />
                                                ))}
                                            </svg>

                                            {/* Light pulse: a bright copy seen through a band that slides down. */}
                                            <svg
                                                viewBox="0 0 56 100"
                                                preserveAspectRatio="none"
                                                fill="none"
                                                style={{
                                                    animation: `dna-pulse ${PULSE_SECONDS}s linear ${3 + (index * PULSE_SECONDS) / STEPS.length}s infinite both`,
                                                }}
                                                className="absolute inset-0 h-full w-full [mask-image:linear-gradient(transparent,black,transparent)] [mask-size:100%_30%] [mask-repeat:no-repeat] motion-reduce:hidden [&_path]:[vector-effect:non-scaling-stroke]"
                                            >
                                                {FRONT.map(({ d }) => (
                                                    <path
                                                        key={d}
                                                        d={d}
                                                        className="stroke-white"
                                                        strokeWidth={3}
                                                    />
                                                ))}
                                            </svg>
                                        </div>

                                        <span
                                            aria-hidden="true"
                                            style={delay}
                                            className={`relative z-10 mx-1.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-900 text-electric-300 shadow-[0_0_22px] ring-2 shadow-electric-400/45 ring-electric-400/80 transition duration-500 motion-reduce:transition-none ${processVisible ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
                                        >
                                            <Icon
                                                className="h-4 w-4"
                                                strokeWidth={2}
                                            />
                                        </span>
                                        <div
                                            style={delay}
                                            className={`min-w-0 pt-1.5 ${revealClasses(processVisible)}`}
                                        >
                                            <h4 className="leading-snug font-semibold sm:text-lg">
                                                {title}
                                            </h4>
                                            <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                                                {text}
                                            </p>
                                        </div>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
