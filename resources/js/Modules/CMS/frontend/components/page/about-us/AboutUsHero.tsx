import { cn } from '@/Core/Shared/utils/utils';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsHeroProps = Pick<AboutUs, 'siteName' | 'stats'>;

/**
 * Light editorial hero: the mission statement and a short introduction share a row,
 * and the live catalogue figures run along the foot as a ledger.
 */
export default function AboutUsHero({ siteName, stats }: AboutUsHeroProps) {
    return (
        <section
            aria-labelledby="about-hero"
            className="relative isolate mt-4 overflow-hidden rounded-sm border border-primary/30 bg-linear-to-br from-primary/12 to-white to-65% sm:mt-5"
        >
            {/* Drawing-sheet hatch fading out from the top-right corner, warmed by a soft brand glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                <div className="absolute inset-y-0 right-0 w-full bg-[repeating-linear-gradient(135deg,color-mix(in_oklab,var(--color-primary)_35%,transparent)_0_1px,transparent_1px_11px)] mask-[linear-gradient(to_bottom_left,black,transparent_60%)] lg:w-3/5" />
                <div className="absolute -top-44 -right-28 size-96 rounded-full bg-primary/15 blur-3xl sm:size-120" />
            </div>

            <div className="grid gap-3 px-5 py-10 sm:gap-4 sm:px-10 sm:py-14 lg:grid-cols-2 lg:items-end lg:gap-16 lg:px-14 lg:py-16">
                <h1
                    id="about-hero"
                    className="max-w-2xl text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl lg:text-4xl"
                >
                    We’re making industrial buying{' '}
                    <span className="bg-linear-to-t from-primary/30 from-35% to-transparent to-35% box-decoration-clone">
                        simple, clear and dependable.
                    </span>
                </h1>
                <p className="max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
                    {siteName} is a B2B and B2C marketplace for industrial
                    products. From the catalogue to the quotation and the
                    delivery, {siteName} keeps every step in one place, so
                    finding the right product at the right price takes less time
                    and less effort.
                </p>
            </div>

            {stats.length > 0 && (
                <dl className="grid grid-cols-1 border-t border-primary/30 bg-white/80 backdrop-blur-sm sm:grid-cols-2">
                    {stats.map(({ label, value }, index) => (
                        <div
                            key={label}
                            className={cn(
                                // Phones get spec-sheet rows, since three columns are too narrow for the labels.
                                'flex min-w-0 items-baseline justify-between gap-4 px-5 py-4 sm:flex-col-reverse sm:items-stretch sm:justify-start sm:gap-1 sm:px-10 sm:py-6 lg:px-14',
                                index > 0 &&
                                    'border-t border-primary/30 sm:border-t-0 sm:border-l',
                            )}
                        >
                            <dt className="font-mono text-[10px] tracking-[0.08em] text-gray-500 uppercase sm:text-[11px]">
                                {label}
                            </dt>
                            <dd className="text-2xl font-semibold tracking-tight text-gray-950 tabular-nums sm:text-3xl">
                                {value.toLocaleString('en-US')}
                            </dd>
                        </div>
                    ))}
                </dl>
            )}
        </section>
    );
}
