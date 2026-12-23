import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import ServiceMedia from '@/Modules/Product/frontend/components/services/ServiceMedia';
import {
    serviceContent,
    serviceHref,
} from '@/Modules/Product/frontend/composables/services/useServiceContent';
import type { Service } from '@/Modules/Product/frontend/types/services/service';

interface ServiceIndexRowProps {
    service: Service;
}

/** How many scope items to preview as tags on the row. */
const PREVIEW_ITEMS = 3;

/**
 * One row of the services index: picture, name and summary, a preview of the scope, and an
 * arrow. The whole row is a single link to the service's detail page.
 */
export default function ServiceIndexRow({ service }: ServiceIndexRowProps) {
    const content = serviceContent(service);
    const preview = content.scope.slice(0, PREVIEW_ITEMS);

    return (
        <Link
            href={serviceHref(service.slug)}
            className="group relative grid gap-5 px-5 py-7 transition-colors duration-300 outline-none hover:bg-primary/[0.03] focus-visible:bg-primary/[0.04] sm:grid-cols-[11rem_1fr] sm:gap-x-7 sm:px-8 sm:py-9 lg:grid-cols-[14rem_1fr_minmax(0,22rem)_auto] lg:items-center lg:gap-10 lg:py-10"
        >
            <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-electric-500 transition-transform duration-500 group-hover:scale-y-100 group-focus-visible:scale-y-100"
            />

            <ServiceMedia
                imageUrl={service.image_url}
                Icon={content.Icon}
                size="md"
                className="aspect-[16/9] w-full rounded-2xl sm:row-span-2 sm:aspect-[4/3] lg:row-span-1"
            />

            <div className="min-w-0 sm:self-center">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="line-clamp-2 min-w-0 text-xl font-semibold tracking-tight wrap-break-word text-gray-900 transition-colors group-hover:text-primary sm:text-2xl">
                        {service.name}
                    </h2>
                    {service.is_featured && (
                        <span className="rounded-full bg-electric-500/15 px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-electric-700 uppercase">
                            Popular
                        </span>
                    )}
                </div>
                {content.summary && (
                    <p className="mt-2 line-clamp-2 max-w-2xl text-sm leading-relaxed wrap-break-word text-gray-600 sm:text-base">
                        {content.summary}
                    </p>
                )}
            </div>

            {preview.length > 0 && (
                <ul
                    aria-label="Includes"
                    className="flex min-w-0 flex-wrap content-start gap-2 sm:col-start-2 lg:col-start-auto lg:content-center"
                >
                    {preview.map((item, index) => (
                        <li
                            key={`${index}-${item}`}
                            title={item}
                            className="max-w-full truncate rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                        >
                            {item}
                        </li>
                    ))}
                    {content.scope.length > PREVIEW_ITEMS && (
                        <li className="rounded-full px-1 py-1 text-xs font-semibold text-primary">
                            +{content.scope.length - PREVIEW_ITEMS} more
                        </li>
                    )}
                </ul>
            )}

            <span
                aria-hidden="true"
                className="hidden h-12 w-12 place-items-center rounded-full text-primary ring-1 ring-gray-200 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:ring-primary lg:col-start-4 lg:grid"
            >
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </span>
        </Link>
    );
}
