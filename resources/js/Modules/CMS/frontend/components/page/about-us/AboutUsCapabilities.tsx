import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';

import { cn } from '@/Core/Shared/utils/utils';
import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsCapabilitiesProps = Pick<
    AboutUs,
    'siteName' | 'featuredCapability' | 'capabilities'
>;

const tileLinkClass =
    'group/link mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-gray-950 transition-colors hover:text-primary-700 focus-visible:underline focus-visible:outline-none';

/**
 * Asymmetric bento: a large featured tile (2 x 2 from `lg`), four standard tiles
 * beside it, and the last tile running the full width underneath.
 */
export default function AboutUsCapabilities({
    siteName,
    featuredCapability,
    capabilities,
}: AboutUsCapabilitiesProps) {
    const { Icon: FeaturedIcon } = featuredCapability;

    return (
        <section
            aria-labelledby="about-capabilities"
            className="mt-16 sm:mt-20 lg:mt-32"
        >
            <AboutUsSectionHeading
                id="about-capabilities"
                title={`What you can do on ${siteName}`}
                description="Everything from finding the right part to getting it delivered sits in one place, for one-off purchases and repeat business buying alike."
            />

            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-gray-200 bg-gray-200 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
                <article className="relative isolate flex min-w-0 flex-col overflow-hidden bg-linear-to-br from-primary/10 via-white to-white p-6 sm:col-span-2 sm:p-8 lg:row-span-2">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-primary/15 blur-3xl"
                    />
                    <span className="flex size-12 items-center justify-center bg-gray-950 text-primary">
                        <FeaturedIcon className="size-6" />
                    </span>
                    <h3 className="mt-6 text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl">
                        {featuredCapability.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
                        {featuredCapability.description}
                    </p>
                    <ul className="mt-6 space-y-3">
                        {featuredCapability.highlights.map((highlight) => (
                            <li
                                key={highlight}
                                className="flex gap-3 text-sm text-gray-800"
                            >
                                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center bg-primary text-white">
                                    <Check className="size-3" strokeWidth={3} />
                                </span>
                                <span className="min-w-0">{highlight}</span>
                            </li>
                        ))}
                    </ul>
                    {featuredCapability.link && (
                        <Link
                            href={featuredCapability.link.href}
                            className={tileLinkClass}
                        >
                            {featuredCapability.link.label}
                            <ArrowRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                        </Link>
                    )}
                </article>

                {capabilities.map(
                    ({ id, title, description, Icon, link }, index) => (
                        <article
                            key={id}
                            className={cn(
                                'group flex min-w-0 flex-col bg-white p-6 transition-colors duration-200 hover:bg-gray-50 sm:p-7',
                                // The last tile runs the full width beneath the grid.
                                index === capabilities.length - 1 &&
                                    'sm:col-span-2 lg:col-span-4 lg:flex-row lg:items-center lg:gap-6',
                            )}
                        >
                            <span className="flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                                <Icon className="size-5" />
                            </span>
                            <div className="min-w-0 lg:flex-1">
                                <h3
                                    className={cn(
                                        'mt-5 text-base font-semibold text-gray-950',
                                        index === capabilities.length - 1 &&
                                            'lg:mt-0',
                                    )}
                                >
                                    {title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                    {description}
                                </p>
                            </div>
                            {link && (
                                <Link
                                    href={link.href}
                                    className={tileLinkClass}
                                >
                                    {link.label}
                                    <ArrowRight className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                                </Link>
                            )}
                        </article>
                    ),
                )}
            </div>
        </section>
    );
}
