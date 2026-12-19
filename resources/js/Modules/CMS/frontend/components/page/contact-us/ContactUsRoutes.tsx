import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import type { ContactUs } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsRoutesProps = Pick<ContactUs, 'routes'>;

/** Self-service routes shown beside the form, so requests with their own tools don't wait on a message. */
export default function ContactUsRoutes({ routes }: ContactUsRoutesProps) {
    return (
        <section aria-labelledby="contact-routes" className="min-w-0">
            <h2
                id="contact-routes"
                className="text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl"
            >
                Start in the right place
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-600 sm:mt-4 sm:text-base">
                Some requests move faster through their own tools than through a
                message.
            </p>

            <ul className="mt-6 space-y-3 sm:mt-8">
                {routes.map(
                    ({
                        id,
                        question,
                        description,
                        actionLabel,
                        href,
                        requiresSignIn,
                        Icon,
                    }) => (
                        <li key={id}>
                            {/* A 1px gradient frame: grey at rest, warming to the brand ramp on hover */}
                            <Link
                                href={href}
                                className="group block bg-gray-200 p-px transition-shadow duration-200 hover:bg-linear-to-br hover:from-primary hover:via-electric-400 hover:to-gray-200 hover:shadow-lg hover:shadow-electric-500/10 focus-visible:bg-linear-to-br focus-visible:from-primary focus-visible:via-electric-400 focus-visible:to-gray-200 focus-visible:outline-none"
                            >
                                <span className="flex gap-4 bg-white p-4 sm:p-5">
                                    <span className="flex size-10 shrink-0 items-center justify-center bg-linear-to-br from-primary/20 to-electric-500/5 text-primary-700 transition-colors duration-200 group-hover:from-primary group-hover:to-electric-600 group-hover:text-white">
                                        <Icon className="size-5" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                            <span className="text-sm font-semibold text-gray-950 sm:text-base">
                                                {question}
                                            </span>
                                            {requiresSignIn && (
                                                <span className="border border-gray-200 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-gray-500 uppercase">
                                                    Sign in
                                                </span>
                                            )}
                                        </span>
                                        <span className="mt-1 block text-sm leading-relaxed text-gray-600">
                                            {description}
                                        </span>
                                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-950 transition-colors group-hover:text-primary-700">
                                            {actionLabel}
                                            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                                        </span>
                                    </span>
                                </span>
                            </Link>
                        </li>
                    ),
                )}
            </ul>
        </section>
    );
}
