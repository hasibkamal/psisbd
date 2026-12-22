import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';
import { createElement } from 'react';

import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsProcessProps = Pick<AboutUs, 'steps'>;

/**
 * One partner across the whole job: each stage of an engagement and the part of the business
 * that handles it, linked. The footer's "Talk to an engineer" band follows as the next step.
 */
export default function AboutUsProcess({ steps }: AboutUsProcessProps) {
    return (
        <section
            aria-labelledby="about-process"
            className="bg-background py-16 sm:py-20 lg:py-28"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold tracking-wider text-electric-600 uppercase">
                            How we work
                        </p>
                        <h2
                            id="about-process"
                            className="mt-3 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-4xl"
                        >
                            One partner from first survey to long-term support
                        </h2>
                    </div>
                    <p className="max-w-md text-base leading-relaxed text-pretty text-gray-600 lg:text-right">
                        Every stage is covered by the same team, so nothing
                        falls between contractors.
                    </p>
                </div>

                {/* Four stages: one row on desktop, two columns on tablets, stacked on phones. */}
                <ol className="relative mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-5">
                    {steps.map((step, index) => (
                        <li
                            key={step.id}
                            className="relative flex flex-col rounded-3xl bg-white p-6 ring-1 ring-gray-200/80 sm:p-7"
                        >
                            <div className="flex items-center gap-3">
                                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-white">
                                    {createElement(step.Icon, {
                                        className: 'h-6 w-6',
                                        strokeWidth: 1.7,
                                    })}
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="h-px flex-1 bg-gradient-to-r from-electric-500/60 to-transparent"
                                />
                                <span className="text-sm font-semibold text-gray-400 tabular-nums">
                                    <span className="sr-only">Step </span>
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                            </div>
                            <h3 className="mt-6 text-xl font-semibold text-gray-900">
                                {step.title}
                            </h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">
                                {step.description}
                            </p>
                            <Link
                                href={step.offer.href}
                                className="group mt-6 inline-flex items-center gap-1.5 self-start border-t border-gray-100 pt-4 text-sm font-semibold text-primary transition-colors hover:text-electric-600"
                            >
                                {step.offer.label}
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
