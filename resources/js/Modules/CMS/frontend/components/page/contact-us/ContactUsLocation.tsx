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
 * Full-width office map with a title bar and a directions button. The address itself is in the
 * contact details beside the form. Nothing sits over the map, so Google's own place card and
 * controls stay usable, and the iframe lazy-loads until it is near the viewport.
 */
export default function ContactUsLocation({
    siteName,
    office,
}: ContactUsLocationProps) {
    return (
        <section
            id="contact-office"
            aria-labelledby="contact-office-title"
            className="overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200/80"
        >
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <div className="flex items-start gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary">
                        <MapPin className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0">
                        <h2
                            id="contact-office-title"
                            className="text-lg font-semibold tracking-tight text-gray-900"
                        >
                            Find us
                        </h2>
                        <p className="text-sm text-gray-500">
                            {office.address}
                        </p>
                    </div>
                </div>
                <a
                    href={office.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group h-11 shrink-0 self-start px-5 text-sm sm:self-auto ${contactGradientButtonClass}`}
                >
                    Get directions
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    <span className="sr-only">(opens Google Maps)</span>
                </a>
            </div>

            <iframe
                src={office.mapEmbedUrl}
                title={`Map showing the ${siteName} office`}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="block h-72 w-full border-0 border-t border-gray-100 bg-gray-100 sm:h-96 lg:h-[28rem]"
            />
        </section>
    );
}
