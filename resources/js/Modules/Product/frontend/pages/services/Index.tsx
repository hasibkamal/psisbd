import { Head, Link, usePage } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

import ServiceIndexRow from '@/Modules/Product/frontend/components/services/ServiceIndexRow';
import type { ServicesIndexProps } from '@/Modules/Product/frontend/types/services/service';

/**
 * Services list: one full-width row per service, quick to scan and with no
 * filters. Each row opens that service's detail page.
 */
export default function ServicesIndex() {
    const { services } = usePage<ServicesIndexProps>().props;

    return (
        <>
            <Head title="Engineering Services">
                <meta
                    name="description"
                    content="Electrical, instrumentation and automation engineering services: design, installation, commissioning and maintenance."
                />
            </Head>

            <section className="relative isolate overflow-hidden bg-primary-950 text-white">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] bg-[size:56px_56px]"
                />
                <div
                    aria-hidden="true"
                    className="absolute -top-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-electric-500/20 blur-[130px]"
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
                            Engineering services
                        </span>
                    </nav>

                    <div className="mt-10 max-w-3xl">
                        <p className="text-sm font-semibold tracking-wider text-electric-300 uppercase">
                            What we do
                        </p>
                        <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                            Engineering services
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-relaxed text-pretty text-white/70 sm:text-lg">
                            Our engineers design, install, commission and
                            maintain the power, control and automation systems
                            your plant runs on.
                        </p>
                    </div>
                </div>
            </section>

            <div className="bg-background py-12 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                    {services.length > 0 ? (
                        <ul className="divide-y divide-gray-100 overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200/80">
                            {services.map((service) => (
                                <li key={service.id}>
                                    <ServiceIndexRow service={service} />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="rounded-3xl bg-white p-10 text-center text-gray-600 ring-1 ring-gray-200/80">
                            Our services will be listed here soon.{' '}
                            <Link
                                href="/contact?topic=services"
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
