import type { Csr } from '@/Modules/CMS/frontend/types/page/csr/csr';

type CsrHeroProps = Pick<Csr, 'siteName'>;

/** Light editorial hero, matching the About page: the CSR statement and a short introduction share a row. */
export default function CsrHero({ siteName }: CsrHeroProps) {
    return (
        <section
            aria-labelledby="csr-hero"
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
                <div>
                    <p className="font-mono text-[11px] tracking-[0.08em] text-gray-500 uppercase">
                        Corporate Social Responsibility
                    </p>
                    <h1
                        id="csr-hero"
                        className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-gray-950 sm:text-3xl lg:text-4xl"
                    >
                        Good business should be{' '}
                        <span className="bg-linear-to-t from-primary/30 from-35% to-transparent to-35% box-decoration-clone">
                            good for everyone it reaches.
                        </span>
                    </h1>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
                    {siteName} connects industrial buyers and suppliers every
                    day. We want that work to support safer workplaces, less
                    waste, fair dealing and stronger local businesses. These are
                    the commitments that guide how we run the marketplace.
                </p>
            </div>
        </section>
    );
}
