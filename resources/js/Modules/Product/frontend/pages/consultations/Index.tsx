import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

import ConsultationCard from '@/Modules/Product/frontend/components/consultations/ConsultationCard';
import type { ConsultationsIndexProps } from '@/Modules/Product/frontend/types/consultations/consultation';

/**
 * Consultations list: engagement cards that show what each consultation delivers, with no
 * filters. Each card opens that consultation's detail page.
 */
export default function ConsultationsIndex() {
    const { consultations } = usePage<ConsultationsIndexProps>().props;

    return (
        <>
            <Head title="Consultations">
                <meta
                    name="description"
                    content="Engineering consultations: feasibility studies, energy and safety audits, design reviews and maintenance strategy, with a clear report you can act on."
                />
            </Head>

            <section className="relative isolate overflow-hidden bg-primary-950 text-white">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.08)_1px,transparent_0)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] bg-[size:24px_24px]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -bottom-40 left-1/3 -z-10 h-[26rem] w-[26rem] rounded-full bg-electric-500/20 blur-[130px]"
                />

                <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pt-10 lg:pb-20 xl:px-10">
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
                            Consultations
                        </span>
                    </nav>

                    <div className="mx-auto mt-10 max-w-3xl text-center">
                        <p className="text-sm font-semibold tracking-wider text-electric-300 uppercase">
                            Expert advice
                        </p>
                        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                            Consultations
                        </h1>
                        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
                            Independent advice from our engineers before you
                            commit: studies, audits and reviews that end with a
                            clear report you can act on.
                        </p>
                    </div>
                </div>
            </section>

            <div className="bg-background py-12 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                    {consultations.length > 0 ? (
                        <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                            {consultations.map((consultation) => (
                                <li key={consultation.id}>
                                    <ConsultationCard
                                        consultation={consultation}
                                    />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="rounded-3xl bg-white p-10 text-center text-gray-600 ring-1 ring-gray-200/80">
                            Our consultations will be listed here soon.{' '}
                            <Link
                                href="/contact?topic=consultations"
                                className="font-semibold text-primary underline underline-offset-4"
                            >
                                Contact us
                            </Link>{' '}
                            in the meantime.
                        </p>
                    )}
                </div>
            </div>
        </>
    );
}
