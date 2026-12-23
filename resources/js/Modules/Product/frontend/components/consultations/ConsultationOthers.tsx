import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import ConsultationMedia from '@/Modules/Product/frontend/components/consultations/ConsultationMedia';
import {
    CONSULTATIONS_URL,
    consultationContent,
    consultationHref,
} from '@/Modules/Product/frontend/composables/consultations/useConsultationContent';
import type { Consultation } from '@/Modules/Product/frontend/types/consultations/consultation';

interface ConsultationOthersProps {
    others: Consultation[];
}

/**
 * "Other consultations": consultations only, with a link to the full list. Each card is one link to
 * that consultation's page.
 */
export default function ConsultationOthers({
    others,
}: ConsultationOthersProps) {
    if (others.length === 0) {
        return null;
    }

    return (
        <section
            aria-labelledby="consultation-others"
            className="bg-white py-14 sm:py-16 lg:py-24"
        >
            <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10">
                <div className="flex items-end justify-between gap-4">
                    <h2
                        id="consultation-others"
                        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl"
                    >
                        Other consultations
                    </h2>
                    <Link
                        href={CONSULTATIONS_URL}
                        className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-electric-600"
                    >
                        All consultations
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>

                <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {others.map((consultation) => {
                        const content = consultationContent(consultation);

                        return (
                            <li key={consultation.id}>
                                <Link
                                    href={consultationHref(consultation.slug)}
                                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-gray-50 ring-1 ring-gray-200/80 transition-all duration-300 outline-none hover:-translate-y-1 hover:bg-white hover:shadow-xl hover:shadow-primary/10 focus-visible:ring-2 focus-visible:ring-primary/50"
                                >
                                    <ConsultationMedia
                                        imageUrl={consultation.image_url}
                                        Icon={content.Icon}
                                        size="sm"
                                        className="aspect-[16/9] w-full"
                                    />
                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="line-clamp-2 leading-snug font-semibold wrap-break-word text-gray-900 transition-colors group-hover:text-primary">
                                            {consultation.name}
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
