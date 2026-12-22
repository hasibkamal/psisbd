import { Link } from '@inertiajs/react';
import { ArrowRight, Globe, Headset, Package, ShieldCheck } from 'lucide-react';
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

const STEPS = [
    {
        title: 'Consult',
        text: 'We assess your site, loads and process requirements.',
    },
    {
        title: 'Design & Source',
        text: 'Drawings, specifications and the right equipment, sourced locally or internationally.',
    },
    {
        title: 'Install & Commission',
        text: 'Installation, testing and commissioning by our own engineers.',
    },
    {
        title: 'Maintain',
        text: 'Preventive and predictive maintenance that keeps your plant running.',
    },
];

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

                        <ol className="relative mt-8 space-y-7">
                            {/* Track, and the line that draws down it on reveal. */}
                            <span
                                aria-hidden="true"
                                className="absolute top-5 bottom-5 left-5 w-px -translate-x-1/2 bg-white/10"
                            />
                            <span
                                aria-hidden="true"
                                className={`absolute top-5 bottom-5 left-5 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-electric-400 to-primary-400 transition-transform duration-[1600ms] ease-out motion-reduce:transition-none ${processVisible ? 'scale-y-100' : 'scale-y-0'}`}
                            />

                            {STEPS.map((step, index) => (
                                <li
                                    key={step.title}
                                    style={{
                                        transitionDelay: `${250 + index * 300}ms`,
                                    }}
                                    className={`relative flex gap-5 ${revealClasses(processVisible)}`}
                                >
                                    <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-900 text-sm font-bold text-electric-300 ring-2 ring-electric-400/60">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="pt-1.5">
                                        <span className="block font-semibold">
                                            {step.title}
                                        </span>
                                        <span className="mt-1 block text-sm leading-relaxed text-white/65">
                                            {step.text}
                                        </span>
                                    </span>
                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
