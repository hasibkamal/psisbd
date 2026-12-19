import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';
import { useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import { cn } from '@/Core/Shared/utils/utils';
import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsAudiencesProps = Pick<AboutUs, 'siteName' | 'audiences'>;

/** Segmented tabs (Customers / Companies / Vendors) with arrow-key navigation, showing one panel at a time. */
export default function AboutUsAudiences({
    siteName,
    audiences,
}: AboutUsAudiencesProps) {
    const [activeId, setActiveId] = useState(audiences[0]?.id);
    const baseId = useId();
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const active =
        audiences.find((audience) => audience.id === activeId) ?? audiences[0];

    if (!active) {
        return null;
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        const current = audiences.findIndex(({ id }) => id === active.id);
        const last = audiences.length - 1;
        const next =
            event.key === 'ArrowRight'
                ? current === last
                    ? 0
                    : current + 1
                : event.key === 'ArrowLeft'
                  ? current === 0
                      ? last
                      : current - 1
                  : event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? last
                      : null;

        if (next === null) {
            return;
        }

        event.preventDefault();
        setActiveId(audiences[next].id);
        tabRefs.current[next]?.focus();
    };

    const { Icon } = active;

    return (
        <section
            aria-labelledby="about-audiences"
            className="mt-16 sm:mt-20 lg:mt-32"
        >
            <AboutUsSectionHeading
                id="about-audiences"
                title="Built for everyone in the supply chain"
                description={`${siteName} works for people buying for themselves, teams buying for a company, and the suppliers who serve them both.`}
            />

            <div className="mt-8 sm:mt-10">
                <div
                    role="tablist"
                    aria-label="Who it's for"
                    className="grid grid-cols-3 border border-gray-200 bg-gray-50 p-1"
                >
                    {audiences.map(({ id, label }, index) => {
                        const isActive = id === active.id;

                        return (
                            <button
                                key={id}
                                ref={(element) => {
                                    tabRefs.current[index] = element;
                                }}
                                type="button"
                                role="tab"
                                id={`${baseId}-tab-${id}`}
                                aria-selected={isActive}
                                aria-controls={`${baseId}-panel`}
                                tabIndex={isActive ? 0 : -1}
                                onClick={() => setActiveId(id)}
                                onKeyDown={handleKeyDown}
                                className={cn(
                                    'min-w-0 cursor-pointer px-2 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:outline-none sm:py-3',
                                    isActive
                                        ? 'bg-gray-950 text-white'
                                        : 'text-gray-600 hover:bg-white hover:text-gray-950',
                                )}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                <div
                    role="tabpanel"
                    id={`${baseId}-panel`}
                    aria-labelledby={`${baseId}-tab-${active.id}`}
                    className="grid grid-cols-1 border-x border-b border-gray-200 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]"
                >
                    <div
                        key={active.id}
                        className="min-w-0 animate-in p-6 duration-300 fade-in sm:p-8 lg:p-10"
                    >
                        <span className="flex size-11 items-center justify-center bg-primary/10 text-primary">
                            <Icon className="size-5" />
                        </span>
                        <h3 className="mt-5 text-lg font-semibold tracking-tight text-gray-950 sm:text-xl">
                            {active.title}
                        </h3>
                        <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
                            {active.description}
                        </p>
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            {active.points.map((point) => (
                                <li
                                    key={point}
                                    className="flex gap-3 text-sm text-gray-800"
                                >
                                    <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center bg-primary text-white">
                                        <Check
                                            className="size-3"
                                            strokeWidth={3}
                                        />
                                    </span>
                                    <span className="min-w-0">{point}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* The photo fills the panel; the copy sits over a gradient so it stays readable */}
                    <div className="relative isolate flex min-h-72 flex-col justify-end gap-6 overflow-hidden border-t border-gray-200 bg-gray-950 p-6 sm:min-h-80 sm:p-8 lg:min-h-0 lg:border-t-0 lg:border-l">
                        <img
                            key={active.id}
                            src={active.image}
                            alt={active.imageAlt}
                            width={1200}
                            height={800}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 -z-10 size-full animate-in object-cover duration-300 fade-in"
                        />
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 bg-linear-to-t from-gray-950/90 via-gray-950/55 to-gray-950/15"
                        />
                        <p className="text-sm leading-relaxed text-gray-300">
                            Every new account is reviewed by our team before it
                            is activated, and you can start using {siteName} as
                            soon as it is approved.
                        </p>
                        <Link
                            href={active.cta.href}
                            className="group inline-flex h-11 items-center justify-between gap-2 bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-gray-950 focus-visible:outline-none"
                        >
                            {active.cta.label}
                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
