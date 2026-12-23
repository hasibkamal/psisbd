import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import ServiceMedia from '@/Modules/Product/frontend/components/services/ServiceMedia';
import {
    SERVICES_URL,
    serviceContent,
    serviceHref,
} from '@/Modules/Product/frontend/composables/services/useServiceContent';
import type { Service } from '@/Modules/Product/frontend/types/services/service';

interface ServiceOthersProps {
    others: Service[];
}

/**
 * "Other services": services only, with a link to the full list. Each card is one link to
 * that service's page.
 */
export default function ServiceOthers({ others }: ServiceOthersProps) {
    if (others.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="service-others"
            className="bg-white py-14 sm:py-16 lg:py-24"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div className="flex items-end justify-between gap-4">
                    <h2
                        id="service-others"
                        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
                    >
                        Other services
                    </h2>
                    <Link
                        href={SERVICES_URL}
                        className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-electric-600"
                    >
                        All services
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {others.map((service) => {
                        const content = serviceContent(service);

                        return (
                            <li key={service.id}>
                                <Link
                                    href={serviceHref(service.slug)}
                                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-gray-50 ring-1 ring-gray-200/80 transition-all duration-300 outline-none hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-primary/10 focus-visible:ring-2 focus-visible:ring-primary/50"
                                >
                                    <ServiceMedia
                                        imageUrl={service.image_url}
                                        Icon={content.Icon}
                                        size="sm"
                                        className="aspect-[16/9] w-full"
                                    />
                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="line-clamp-2 leading-snug font-semibold wrap-break-word text-gray-900 transition-colors group-hover:text-primary">
                                            {service.name}
                                        </h3>
                                        {content.summary && (
                                            <p className="mt-2 line-clamp-2 text-sm leading-relaxed wrap-break-word text-gray-600">
                                                {content.summary}
                                            </p>
                                        )}
                                        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-primary">
                                            Learn more
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}
