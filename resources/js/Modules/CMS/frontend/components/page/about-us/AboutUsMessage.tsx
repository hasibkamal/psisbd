import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';
import cms from '@/routes/cms';

type AboutUsMessageProps = Pick<AboutUs, 'message'>;

/**
 * Closing letter, centred on a hatch-framed sheet and signed, with the page's one
 * pointer to the Help Center along its foot. It mirrors the hero's ledger foot so
 * the page opens and closes on the same frame.
 */
export default function AboutUsMessage({ message }: AboutUsMessageProps) {
    const { title, paragraphs, author, role, photo } = message;

    return (
        <section
            aria-labelledby="about-message"
            className="relative isolate mt-16 overflow-hidden rounded-sm border border-gray-200 bg-white sm:mt-20 lg:mt-32"
        >
            {/* Hatch around the edges only, leaving the letter on a clear centre; phones are too narrow for a frame */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute inset-0 hidden bg-[repeating-linear-gradient(135deg,var(--color-gray-200)_0_1px,transparent_1px_11px)] mask-[radial-gradient(ellipse_at_center,transparent_45%,black_100%)] sm:block" />
                <div className="absolute -bottom-40 left-1/2 h-72 w-3/4 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
            </div>

            <div className="mx-auto max-w-3xl px-5 py-12 text-center sm:px-10 sm:py-16 lg:py-20">
                <h2
                    id="about-message"
                    className="text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl"
                >
                    {title}
                </h2>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-gray-700 sm:mt-6 sm:text-lg">
                    {paragraphs.map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                    ))}
                </div>

                <span
                    aria-hidden="true"
                    className="mx-auto mt-8 block h-0.5 w-10 bg-primary sm:mt-10"
                />
                <div className="mt-5 flex items-center justify-center gap-3">
                    {photo && (
                        <img
                            src={photo}
                            alt={author}
                            onError={(event) => {
                                event.currentTarget.hidden = true;
                            }}
                            className="size-12 shrink-0 object-cover"
                        />
                    )}
                    <div className={photo ? 'min-w-0 text-left' : 'min-w-0'}>
                        <p className="text-sm font-semibold text-gray-950">
                            {author}
                        </p>
                        {role && (
                            <p className="mt-0.5 font-mono text-[11px] tracking-wider text-gray-500 uppercase">
                                {role}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-2 border-t border-gray-200 bg-white/80 px-5 py-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10 lg:px-14">
                <p className="text-sm text-gray-600">
                    Have a question about ordering, quotations or your account?
                </p>
                <Link
                    href={cms.help.index()}
                    className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-gray-950 transition-colors hover:text-primary-700 focus-visible:underline focus-visible:outline-none"
                >
                    Visit the Help Center
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
            </div>
        </section>
    );
}
