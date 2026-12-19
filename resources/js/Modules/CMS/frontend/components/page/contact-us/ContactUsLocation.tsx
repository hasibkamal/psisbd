import { ArrowUpRight, MapPin } from 'lucide-react';

import { contactGradientButtonClass } from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsGradient';
import type {
    ContactUs,
    ContactUsOffice,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsLocationProps extends Pick<ContactUs, 'siteName'> {
    office: ContactUsOffice;
}

/**
 * Office card: the configured address and a directions link on a softly lit panel, beside an
 * interactive Google Map. The iframe lazy-loads, so the map only costs anything once it is near
 * the viewport.
 */
export default function ContactUsLocation({
    siteName,
    office,
}: ContactUsLocationProps) {
    return (
        <section
            aria-labelledby="contact-office"
            className="mt-16 grid grid-cols-1 overflow-hidden rounded-sm border border-gray-200 sm:mt-20 lg:mt-32 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]"
        >
            <div className="relative isolate flex min-w-0 flex-col justify-between gap-8 overflow-hidden bg-white px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10"
                >
                    <div className="absolute -top-28 -left-24 size-72 rounded-full bg-primary/15 blur-3xl" />
                    <div className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-primary via-electric-500 to-transparent" />
                </div>

                <div>
                    <span className="flex size-12 items-center justify-center border border-primary text-primary">
                        <MapPin
                            aria-hidden="true"
                            strokeWidth={1.75}
                            className="size-6"
                        />
                    </span>
                    <h2
                        id="contact-office"
                        className="mt-5 text-xl font-semibold tracking-tight text-gray-950 sm:text-2xl"
                    >
                        Visit our office
                    </h2>
                    <address className="mt-3 text-base leading-relaxed text-gray-700 not-italic sm:mt-4">
                        {office.address}
                    </address>
                </div>
                <a
                    href={office.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group h-11 w-full px-5 text-sm sm:w-fit ${contactGradientButtonClass}`}
                >
                    Get directions
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only">(opens Google Maps)</span>
                </a>
            </div>

            <div className="min-w-0 border-t border-gray-200 bg-gray-100 lg:border-t-0 lg:border-l">
                <iframe
                    src={office.mapEmbedUrl}
                    title={`Map showing the ${siteName} office`}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block h-80 w-full border-0 sm:h-96 lg:h-full lg:min-h-112"
                />
            </div>
        </section>
    );
}
