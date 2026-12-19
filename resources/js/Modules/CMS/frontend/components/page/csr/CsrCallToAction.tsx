import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import type { Csr } from '@/Modules/CMS/frontend/types/page/csr/csr';

type CsrCallToActionProps = Pick<Csr, 'primaryCta' | 'secondaryCta'>;

/** Closing invitation for suppliers, customers and organisations to work with us on CSR initiatives. */
export default function CsrCallToAction({
    primaryCta,
    secondaryCta,
}: CsrCallToActionProps) {
    return (
        <section
            aria-labelledby="csr-cta"
            className="mt-16 flex flex-col gap-6 rounded-sm border border-primary/30 bg-primary/5 px-5 py-10 sm:mt-20 sm:px-10 sm:py-12 lg:mt-32 lg:flex-row lg:items-center lg:justify-between lg:px-14"
        >
            <div className="max-w-2xl">
                <h2
                    id="csr-cta"
                    className="text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl"
                >
                    Have an idea we can work on together?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 sm:text-base">
                    Whether you are a supplier, a customer or a community
                    organisation, we would like to hear about initiatives we can
                    support.
                </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                    href={primaryCta.href}
                    className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary/90"
                >
                    {primaryCta.label}
                    <ArrowRight className="size-4" />
                </Link>
                <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center rounded-sm border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 transition-colors hover:border-primary hover:text-primary"
                >
                    {secondaryCta.label}
                </Link>
            </div>
        </section>
    );
}
