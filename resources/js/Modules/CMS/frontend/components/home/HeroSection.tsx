import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    Boxes,
    Cog,
    Cpu,
    Lightbulb,
    ShieldCheck,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Autoplay, EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';

import type { HomeSlider } from '@/Modules/CMS/frontend/types/home/home';

interface HeroSectionProps {
    sliders: HomeSlider[];
    categoriesCount: number;
    servicesCount: number;
}

const CAPABILITY_CHIPS = [
    'LV · MV · HV Systems',
    'PLC · SCADA · HMI',
    'Instrumentation',
    'OEM Supply',
];

interface EntryCard {
    title: string;
    text: string;
    href: string;
    Icon: LucideIcon;
}

const ENTRY_CARDS: EntryCard[] = [
    {
        title: 'Engineering Services',
        text: 'Installation, testing, commissioning and maintenance for LV to HV power, motor control and automation systems.',
        href: '/services',
        Icon: Wrench,
    },
    {
        title: 'Equipment Supply',
        text: 'OEM electrical, instrumentation and automation equipment, original spare parts and complete system packages.',
        href: '/products',
        Icon: Boxes,
    },
    {
        title: 'Consultations',
        text: 'Feasibility studies, energy and safety audits, design reviews and maintenance strategy from experienced engineers.',
        href: '/consultations',
        Icon: Lightbulb,
    },
];

/** Counts from 0 up to `value` once, with an ease-out curve. */
function CountUp({
    value,
    duration = 1400,
}: {
    value: number;
    duration?: number;
}) {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setDisplay(value);

            return;
        }

        let frame = 0;
        const start = performance.now();

        const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            setDisplay(Math.round(eased * value));

            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            }
        };

        frame = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frame);
    }, [value, duration]);

    return <span className="tabular-nums">{display}</span>;
}

/** Small frosted card floating over the hero visual. */
function FloatingCard({
    Icon,
    title,
    text,
    className,
}: {
    Icon: LucideIcon;
    title: string;
    text: string;
    className: string;
}) {
    return (
        <div
            className={`absolute flex animate-in items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-2xl shadow-primary-950/40 backdrop-blur-md duration-700 fill-mode-both fade-in ${className}`}
        >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric-400 to-electric-600 text-primary-950">
                <Icon className="h-5 w-5" />
            </span>
            <span className="min-w-0">
                <span className="block text-sm font-semibold whitespace-nowrap text-white">
                    {title}
                </span>
                <span className="block text-xs whitespace-nowrap text-white/60">
                    {text}
                </span>
            </span>
        </div>
    );
}

/**
 * Right-hand hero visual: the admin's sliders when there are any, otherwise a
 * brand composition (rotating gear rings around a charged core).
 */
function HeroVisual({ sliders }: { sliders: HomeSlider[] }) {
    return (
        <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            {sliders.length > 0 ? (
                <div className="absolute inset-6 overflow-hidden rounded-[2rem] shadow-2xl ring-1 shadow-primary-950/50 ring-white/15">
                    <Swiper
                        modules={[Autoplay, EffectFade]}
                        effect="fade"
                        fadeEffect={{ crossFade: true }}
                        speed={900}
                        loop={sliders.length > 1}
                        autoplay={{
                            delay: 4500,
                            disableOnInteraction: false,
                        }}
                        className="h-full w-full"
                    >
                        {sliders.map((slider) => (
                            <SwiperSlide key={slider.id}>
                                <img
                                    src={slider.image}
                                    alt={slider.title}
                                    className="h-full w-full object-cover"
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-primary-950/50 via-transparent to-transparent" />
                </div>
            ) : (
                <div aria-hidden="true" className="absolute inset-0">
                    <div className="absolute inset-0 rounded-full border border-white/10" />
                    <div className="absolute inset-[9%] rounded-full border border-dashed border-electric-400/30 motion-safe:animate-[spin_70s_linear_infinite]" />
                    <div className="absolute inset-[20%] rounded-full bg-gradient-to-br from-white/[0.07] to-transparent ring-1 ring-white/10" />
                    <Cog
                        strokeWidth={0.6}
                        className="absolute inset-[14%] h-[72%] w-[72%] text-white/[0.12] motion-safe:animate-[spin_45s_linear_infinite]"
                    />
                    <div className="absolute inset-0 grid place-items-center">
                        <span className="relative grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-electric-400 via-electric-500 to-primary-500 shadow-[0_0_90px_-5px] shadow-electric-400/70 sm:h-32 sm:w-32">
                            <span className="absolute inset-0 rounded-full bg-electric-400/40 motion-safe:animate-ping motion-safe:[animation-duration:3s]" />
                            <Zap
                                className="relative h-12 w-12 fill-white/25 text-white sm:h-14 sm:w-14"
                                strokeWidth={1.6}
                            />
                        </span>
                    </div>
                </div>
            )}

            <FloatingCard
                Icon={Zap}
                title="LV · MV · HV"
                text="Power distribution"
                className="top-[6%] -left-2 delay-500 slide-in-from-left-6 sm:-left-6"
            />
            <FloatingCard
                Icon={Cpu}
                title="PLC · SCADA · HMI"
                text="Industrial automation"
                className="top-[44%] -right-2 delay-700 slide-in-from-right-6 sm:-right-8"
            />
            <FloatingCard
                Icon={ShieldCheck}
                title="Original OEM parts"
                text="Local & international sourcing"
                className="bottom-[6%] left-[4%] delay-900 slide-in-from-bottom-6"
            />
        </div>
    );
}

const HeroSection = ({
    sliders,
    categoriesCount,
    servicesCount,
}: HeroSectionProps) => {
    const stats = [
        categoriesCount > 0 && {
            value: categoriesCount,
            suffix: '+',
            label: 'Product categories',
        },
        servicesCount > 0 && {
            value: servicesCount,
            suffix: '',
            label: 'Engineering services',
        },
    ].filter(Boolean) as { value: number; suffix: string; label: string }[];

    return (
        <>
            <section className="relative isolate overflow-hidden bg-primary-950 text-white">
                {/* Background: deep navy field, fading blueprint grid, brand glows. */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800"
                />
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] bg-[size:56px_56px]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -top-40 -right-24 -z-10 h-[32rem] w-[32rem] rounded-full bg-electric-500/20 blur-[130px] motion-safe:animate-pulse motion-safe:[animation-duration:7s]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -bottom-48 -left-32 -z-10 h-[34rem] w-[34rem] rounded-full bg-primary-500/25 blur-[140px]"
                />

                <div className="mx-auto grid max-w-screen-2xl items-center gap-14 px-4 pt-14 pb-32 sm:px-6 sm:pt-20 sm:pb-36 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pt-24 lg:pb-44 xl:px-10">
                    {/* Copy */}
                    <div className="lg:col-span-7 xl:col-span-6">
                        <span className="inline-flex animate-in items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide text-white/80 backdrop-blur duration-700 fill-mode-both fade-in slide-in-from-bottom-3 sm:text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-electric-400 opacity-75 motion-safe:animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-400" />
                            </span>
                            Supply · Service · Consultations · Installation
                        </span>

                        <h1 className="mt-6 animate-in text-4xl leading-[1.08] font-bold tracking-tight text-balance delay-100 duration-700 fill-mode-both fade-in slide-in-from-bottom-4 sm:text-5xl xl:text-6xl">
                            Industrial power &amp; automation,{' '}
                            <span className="bg-gradient-to-r from-electric-300 via-electric-400 to-primary-300 bg-clip-text text-transparent">
                                engineered end to end.
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl animate-in text-base leading-relaxed text-pretty text-white/70 delay-200 duration-700 fill-mode-both fade-in slide-in-from-bottom-4 sm:text-lg">
                            Power Strike supplies electrical, instrumentation
                            and automation equipment, and our engineers install,
                            commission and maintain it, from LV/MV/HV power
                            distribution to PLC, SCADA and motor control.
                        </p>

                        <div className="mt-9 flex animate-in flex-col gap-3 delay-300 duration-700 fill-mode-both fade-in slide-in-from-bottom-4 sm:flex-row">
                            <Link
                                href="/products"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric-500 px-7 text-sm font-semibold text-primary-950 shadow-lg shadow-electric-500/25 transition-all duration-300 hover:bg-electric-400 hover:shadow-electric-400/40 sm:text-base"
                            >
                                Explore Products
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur transition-colors duration-300 hover:border-white/40 hover:bg-white/10 sm:text-base"
                            >
                                Talk to an Engineer
                            </Link>
                        </div>

                        <ul className="mt-8 flex animate-in flex-wrap gap-2 delay-500 duration-700 fill-mode-both fade-in">
                            {CAPABILITY_CHIPS.map((chip) => (
                                <li
                                    key={chip}
                                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-white/65"
                                >
                                    {chip}
                                </li>
                            ))}
                        </ul>

                        {stats.length > 0 && (
                            <dl className="mt-10 flex animate-in flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6 delay-700 duration-700 fill-mode-both fade-in">
                                {stats.map((stat) => (
                                    <div key={stat.label}>
                                        <dt className="sr-only">
                                            {stat.label}
                                        </dt>
                                        <dd className="text-3xl font-bold text-white sm:text-4xl">
                                            <CountUp value={stat.value} />
                                            <span className="text-electric-400">
                                                {stat.suffix}
                                            </span>
                                        </dd>
                                        <dd className="mt-1 text-sm text-white/60">
                                            {stat.label}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                        )}
                    </div>

                    {/* Visual */}
                    <div className="hidden animate-in delay-200 duration-1000 fill-mode-both zoom-in-95 fade-in md:block lg:col-span-5 xl:col-span-6">
                        <HeroVisual sliders={sliders} />
                    </div>
                </div>
            </section>

            {/* Entry cards overlapping the hero's lower edge. `flow-root` keeps the
                negative margin from collapsing through and dragging the white band up. */}
            <div className="flow-root bg-white">
                <div className="relative z-10 mx-auto -mt-20 max-w-screen-2xl px-4 sm:px-6 lg:-mt-24 lg:px-8 xl:px-10">
                    <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
                        {ENTRY_CARDS.map(
                            ({ title, text, href, Icon }, index) => (
                                <Link
                                    key={title}
                                    href={href}
                                    style={{
                                        animationDelay: `${600 + index * 120}ms`,
                                    }}
                                    className="group relative flex animate-in gap-4 overflow-hidden rounded-2xl bg-white p-5 shadow-xl ring-1 shadow-primary-950/10 ring-gray-200/80 transition-all duration-300 fill-mode-both fade-in slide-in-from-bottom-6 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-950/15 hover:ring-primary/25 sm:p-6 md:flex-col"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-electric-500 transition-transform duration-500 group-hover:scale-x-100"
                                    />
                                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-md shadow-primary/30 transition-transform duration-300 group-hover:scale-105">
                                        <Icon
                                            className="h-6 w-6"
                                            strokeWidth={1.8}
                                        />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex items-center justify-between gap-2">
                                            <span className="text-base font-semibold text-gray-900 transition-colors group-hover:text-primary sm:text-lg">
                                                {title}
                                            </span>
                                            <ArrowUpRight className="h-5 w-5 shrink-0 text-gray-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                                        </span>
                                        <span className="mt-1.5 block text-sm leading-relaxed text-gray-600">
                                            {text}
                                        </span>
                                    </span>
                                </Link>
                            ),
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default HeroSection;
