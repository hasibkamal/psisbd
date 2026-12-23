import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    Cog,
    Cpu,
    Gauge,
    MonitorCog,
    PanelsTopLeft,
    PlugZap,
    Ruler,
    Wrench,
    Zap,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement, useState } from 'react';

import {
    revealClasses,
    useRevealOnScroll,
} from '@/Modules/CMS/frontend/composables/home/useRevealOnScroll';
import type { HomeService } from '@/Modules/CMS/frontend/types/home/home';

interface ServicesSectionProps {
    services: HomeService[];
}

const SERVICES_URL = '/services';

/** Picks an icon from keywords in the service name; first match wins. */
const SERVICE_ICONS: [RegExp, LucideIcon][] = [
    [/scada|hmi|monitor/i, MonitorCog],
    [/plc|automation|programming|dcs/i, Cpu],
    [/panel|mcc|switchboard|fabrication/i, PanelsTopLeft],
    [/vfd|drive|inverter|soft starter/i, Gauge],
    [/calibrat|instrument|measure/i, Ruler],
    [/motor|rewind|gear|bearing/i, Cog],
    [/power factor|capacitor|substation|transformer|switchgear/i, PlugZap],
    [/maintenance|repair|support|overhaul/i, Wrench],
    [/electric|cable|earthing|light/i, Zap],
];

function serviceIcon(name: string): LucideIcon {
    return SERVICE_ICONS.find(([pattern]) => pattern.test(name))?.[1] ?? Wrench;
}

/**
 * A service card: the service's image on top (or, with none uploaded or if it fails to load, a
 * branded panel with the service's icon), then its name and summary.
 */
function ServiceCard({ service }: { service: HomeService }) {
    const [imageFailed, setImageFailed] = useState(false);
    const icon = serviceIcon(service.name);
    const showImage = Boolean(service.image) && !imageFailed;

    return (
        <Link
            href={`${SERVICES_URL}/${service.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/25"
        >
            <div
                aria-hidden="true"
                className="relative isolate aspect-video overflow-hidden bg-linear-to-br from-primary-700 via-primary-800 to-primary-950"
            >
                {showImage ? (
                    <img
                        src={service.image ?? undefined}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        onError={() => setImageFailed(true)}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <>
                        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(255_255_255/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.07)_1px,transparent_1px)] mask-[radial-gradient(ellipse_at_top_left,black,transparent_80%)] bg-size-[28px_28px]" />
                        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-electric-500/25 blur-3xl" />
                        {createElement(icon, {
                            strokeWidth: 0.8,
                            className:
                                'absolute -right-4 -bottom-4 h-32 w-32 text-white/10 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:-rotate-6',
                        })}
                        <span className="absolute top-1/2 left-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl bg-white/10 text-electric-300 ring-1 ring-white/20 backdrop-blur-sm">
                            {createElement(icon, {
                                className: 'h-7 w-7',
                                strokeWidth: 1.6,
                            })}
                        </span>
                    </>
                )}
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-linear-to-r from-primary to-electric-500 transition-transform duration-500 group-hover:scale-x-100" />
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="line-clamp-2 text-lg leading-snug font-semibold wrap-break-word text-gray-900 transition-colors group-hover:text-primary">
                    {service.name}
                </h3>
                {service.summary && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed wrap-break-word text-gray-600">
                        {service.summary}
                    </p>
                )}

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
            </div>
        </Link>
    );
}

const ServicesSection = ({ services }: ServicesSectionProps) => {
    const [headingRef, headingVisible] = useRevealOnScroll();
    const [gridRef, gridVisible] = useRevealOnScroll({ threshold: 0.05 });

    if (services.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="services-heading"
            className="bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div
                    ref={headingRef}
                    className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between ${revealClasses(headingVisible)}`}
                >
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-primary/8 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
                            Engineering Services
                        </span>
                        <h2
                            id="services-heading"
                            className="mt-4 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                        >
                            Skilled engineers for every stage of your system
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-pretty text-gray-600 sm:text-lg">
                            Installation, commissioning, automation and
                            maintenance across power, motor control and
                            instrumentation.
                        </p>
                    </div>
                    <Link
                        href={SERVICES_URL}
                        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white sm:self-auto"
                    >
                        View all services
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                <div
                    ref={gridRef}
                    className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
                >
                    {services.map((service, index) => (
                        <div
                            key={service.id}
                            style={{
                                transitionDelay: `${(index % 3) * 90 + Math.floor(index / 3) * 60}ms`,
                            }}
                            className={revealClasses(gridVisible)}
                        >
                            <ServiceCard service={service} />
                        </div>
                    ))}

                    {/* Closing tile: routes anything not listed to a conversation. */}
                    <div
                        style={{ transitionDelay: `${services.length * 60}ms` }}
                        className={revealClasses(gridVisible)}
                    >
                        <Link
                            href="/contact"
                            className="group relative isolate flex h-full min-h-56 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-primary-700 via-primary-800 to-primary-950 p-6 text-white shadow-lg shadow-primary-900/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/30 sm:p-7"
                        >
                            <Cog
                                aria-hidden="true"
                                strokeWidth={0.8}
                                className="absolute -right-10 -bottom-10 -z-10 h-48 w-48 text-white/10 transition-transform duration-[1500ms] ease-out group-hover:rotate-90"
                            />
                            <div>
                                <h3 className="text-xl font-semibold">
                                    Need something specific?
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-white/70">
                                    Tell us about your plant or project and an
                                    engineer will recommend the right scope.
                                </p>
                            </div>
                            <span className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-electric-500 px-5 py-2.5 text-sm font-semibold text-primary-950 transition-colors group-hover:bg-electric-400">
                                Talk to an engineer
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
