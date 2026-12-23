import { Link } from '@inertiajs/react';
import { ArrowRight, Check } from 'lucide-react';

import ConsultationMedia from '@/Modules/Product/frontend/components/consultations/ConsultationMedia';
import {
    consultationContent,
    consultationHref,
} from '@/Modules/Product/frontend/composables/consultations/useConsultationContent';
import type { Consultation } from '@/Modules/Product/frontend/types/consultations/consultation';

interface ConsultationCardProps {
    consultation: Consultation;
}

/** How many deliverables to preview on the card. */
const PREVIEW_ITEMS = 3;

/**
 * An engagement card: picture beside the name, a summary and what you get from it. The whole
 * card is a single link to the consultation's detail page.
 */
export default function ConsultationCard({
    consultation,
}: ConsultationCardProps) {
    const content = consultationContent(consultation);
    const preview = content.deliverables.slice(0, PREVIEW_ITEMS);

    return (
        <Link
            href={consultationHref(consultation.slug)}
            className="group grid h-full overflow-hidden rounded-3xl bg-white ring-1 ring-gray-200/80 transition-all duration-300 outline-none hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 hover:ring-primary/20 focus-visible:ring-2 focus-visible:ring-primary/50 sm:grid-cols-5"
        >
            <div className="relative sm:col-span-2">
                <ConsultationMedia
                    imageUrl={consultation.image_url}
                    Icon={content.Icon}
                    size="md"
                    className="aspect-[16/9] h-full w-full sm:aspect-auto"
                />
                {consultation.is_featured && (
                    <span className="absolute top-4 left-4 rounded-full bg-electric-500 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wide text-primary-950 uppercase">
                        Popular
                    </span>
                )}
            </div>

            <div className="flex flex-col p-6 sm:col-span-3 sm:p-7">
                <h2 className="line-clamp-2 text-xl font-semibold tracking-tight wrap-break-word text-gray-900 transition-colors group-hover:text-primary">
                    {consultation.name}
                </h2>
                {content.summary && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed wrap-break-word text-gray-600">
                        {content.summary}
                    </p>
                )}

                {preview.length > 0 && (
                    <div className="mt-5 border-t border-gray-100 pt-5">
                        <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
                            You get
                        </p>
                        <ul className="mt-3 space-y-2">
                            {preview.map((item, index) => (
                                <li
                                    key={`${index}-${item}`}
                                    className="flex items-start gap-2.5 text-sm text-gray-700"
                                >
                                    <Check
                                        className="mt-0.5 h-4 w-4 shrink-0 text-electric-600"
                                        strokeWidth={2.5}
                                    />
                                    <span className="line-clamp-2 min-w-0 wrap-break-word">
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        {content.deliverables.length > PREVIEW_ITEMS && (
                            <p className="mt-2 pl-6.5 text-sm font-semibold text-primary">
                                +{content.deliverables.length - PREVIEW_ITEMS}{' '}
                                more
                            </p>
                        )}
                    </div>
                )}

                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-primary">
                    View consultation
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
            </div>
        </Link>
    );
}
