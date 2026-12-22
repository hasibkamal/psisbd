import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronRight } from 'lucide-react';

import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsHeroProps = Pick<AboutUs, 'siteName' | 'summary' | 'images'>;

const DISCIPLINES = ['LV · MV · HV', 'Instrumentation', 'PLC & SCADA'];

/**
 * Navy page header. Left: what the company does, in plain words, with the two next steps.
 * Right: real-world photography (substation and on-site testing) instead of abstract art.
 */
export default function AboutUsHero({
    siteName,
    summary,
    images,
}: AboutUsHeroProps) {
    return (
        <section className="relative isolate overflow-hidden bg-primary-950 text-white">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] bg-[size:56px_56px]"
            />
            <div
                aria-hidden="true"
                className="absolute -top-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-electric-500/20 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-48 -left-24 -z-10 h-96 w-96 rounded-full bg-primary-500/25 blur-[120px]"
            />

            <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pt-10 lg:pb-24 xl:px-10">
                <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-1.5 text-sm text-white/60"
                >
                    <Link
                        href="/"
                        className="transition-colors hover:text-white"
                    >
                        Home
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5" />
                    <span aria-current="page" className="text-white">
                        About us
                    </span>
                </nav>

                <div className="mt-10 grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <div className="lg:col-span-6">
                        <p className="text-sm font-semibold tracking-wider text-electric-300 uppercase">
                            About {siteName}
                        </p>
                        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl xl:text-[3.5rem] xl:leading-[1.08]">
                            Power, control and automation for industry in
                            Bangladesh
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
                            {summary}
                        </p>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/services"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric-500 px-7 text-sm font-semibold text-primary-950 shadow-lg shadow-electric-500/25 transition-all duration-300 hover:bg-electric-400 sm:text-base"
                            >
                                View our services
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/10 sm:text-base"
                            >
                                Contact us
                            </Link>
                        </div>
                    </div>

                    {/* Photo composition: wide substation shot with an inset of hands-on testing. */}
                    <div className="relative lg:col-span-6">
                        <div className="relative overflow-hidden rounded-3xl ring-1 ring-white/10">
                            <img
                                src={images.hero.src}
                                alt={images.hero.alt}
                                fetchPriority="high"
                                decoding="async"
                                className="aspect-[4/3] w-full object-cover"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent"
                            />
                            <ul className="absolute right-4 bottom-4 left-4 flex flex-wrap justify-end gap-2 sm:right-5 sm:bottom-5">
                                {DISCIPLINES.map((discipline) => (
                                    <li
                                        key={discipline}
                                        className="rounded-full bg-primary-950/60 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/15 backdrop-blur-md"
                                    >
                                        {discipline}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="absolute -bottom-8 -left-4 hidden w-[42%] overflow-hidden rounded-2xl shadow-2xl ring-4 shadow-black/40 ring-primary-950 sm:block lg:-left-10">
                            <img
                                src={images.heroInset.src}
                                alt={images.heroInset.alt}
                                loading="lazy"
                                decoding="async"
                                className="aspect-[4/3] w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
