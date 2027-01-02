import { Link } from '@inertiajs/react';
import { ArrowRight, ChevronDown, ChevronRight, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';

import { buildWhatsAppEnquiryUrl } from '@/Core/Frontend/utils/productLinks';
import { cn } from '@/Core/Shared/utils/utils';
import ConsultationMedia from '@/Modules/Product/frontend/components/consultations/ConsultationMedia';
import {
    CONSULTATION_CONTACT_URL,
    CONSULTATIONS_URL,
    useConsultationContact,
} from '@/Modules/Product/frontend/composables/consultations/useConsultationContent';
import { useConsultationReadMore } from '@/Modules/Product/frontend/composables/consultations/useConsultationReadMore';
import type {
    Consultation,
    ConsultationContent,
} from '@/Modules/Product/frontend/types/consultations/consultation';

/** Names longer than this (characters) use a smaller heading so they stay readable. */
const LONG_NAME = 60;

interface ConsultationHeroProps {
    consultation: Consultation;
    content: ConsultationContent;
}

/**
 * Consultation page header: where you are, what the consultation is in one paragraph (clamped, with
 * "Read more" when it runs long), and the two next steps (book it, or call). The image, or
 * a branded panel, sits on the right.
 */
export default function ConsultationHero({
    consultation,
    content,
}: ConsultationHeroProps) {
    const { phone } = useConsultationContact();
    const whatsappUrl = buildWhatsAppEnquiryUrl({
        phone,
        name: consultation.name,
        path: `${CONSULTATIONS_URL}/${consultation.slug}`,
    });
    const {
        target: leadTarget,
        expanded: leadExpanded,
        overflowing: leadOverflowing,
        toggle: toggleLead,
    } = useConsultationReadMore<HTMLParagraphElement>();

    return (
        <section className="relative isolate overflow-hidden bg-primary-950 text-white">
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] [mask-image:linear-gradient(to_bottom,black,transparent_85%)] bg-[size:56px_56px]"
            />
            <div
                aria-hidden="true"
                className="absolute -top-40 right-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-electric-500/20 blur-[130px]"
            />

            <div className="mx-auto max-w-screen-2xl px-4 pt-8 pb-14 sm:px-6 sm:pb-16 lg:px-8 lg:pt-10 lg:pb-20 xl:px-10">
                <nav
                    aria-label="Breadcrumb"
                    className="flex min-w-0 items-center gap-1.5 text-sm text-white/60"
                >
                    <Link
                        href="/"
                        className="shrink-0 transition-colors hover:text-white"
                    >
                        Home
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    <Link
                        href={CONSULTATIONS_URL}
                        className="shrink-0 transition-colors hover:text-white"
                    >
                        Consultations
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    <span aria-current="page" className="truncate text-white">
                        {consultation.name}
                    </span>
                </nav>

                <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="min-w-0 lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold tracking-wider text-electric-300 uppercase">
                                Consultation
                            </span>
                            {consultation.is_featured && (
                                <span className="rounded-full bg-electric-500 px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-primary-950 uppercase">
                                    Popular
                                </span>
                            )}
                        </div>
                        <h1
                            className={cn(
                                'mt-4 font-bold tracking-tight text-balance wrap-break-word',
                                consultation.name.length > LONG_NAME
                                    ? 'text-3xl sm:text-4xl'
                                    : 'text-4xl sm:text-5xl',
                            )}
                        >
                            {consultation.name}
                        </h1>
                        {content.lead && (
                            <div className="mt-6 max-w-2xl">
                                <p
                                    ref={leadTarget}
                                    className={cn(
                                        'text-base leading-relaxed text-pretty wrap-break-word text-white/75 sm:text-lg',
                                        !leadExpanded && 'line-clamp-4',
                                    )}
                                >
                                    {content.lead}
                                </p>
                                {leadOverflowing && (
                                    <button
                                        type="button"
                                        onClick={toggleLead}
                                        aria-expanded={leadExpanded}
                                        className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-electric-300 transition-colors hover:text-electric-200"
                                    >
                                        {leadExpanded
                                            ? 'Show less'
                                            : 'Read more'}
                                        <ChevronDown
                                            className={cn(
                                                'h-4 w-4 transition-transform duration-300',
                                                leadExpanded && 'rotate-180',
                                            )}
                                        />
                                    </button>
                                )}
                            </div>
                        )}

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            <Link
                                href={CONSULTATION_CONTACT_URL}
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-electric-500 px-7 text-sm font-semibold text-primary-950 shadow-lg shadow-electric-500/25 transition-colors duration-300 hover:bg-electric-400 sm:text-base"
                            >
                                Book this consultation
                                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                            {whatsappUrl && (
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#1da851] px-7 text-sm font-semibold whitespace-nowrap text-white transition-colors duration-300 hover:bg-[#189447] sm:text-base"
                                >
                                    <FaWhatsapp
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />
                                    Ask on WhatsApp
                                </a>
                            )}
                            {phone && (
                                <a
                                    href={`tel:${phone.replace(/\s/g, '')}`}
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/10 sm:text-base"
                                >
                                    <Phone className="h-4 w-4" />
                                    <span className="sr-only">Call us: </span>
                                    {phone}
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <ConsultationMedia
                            imageUrl={consultation.image_url}
                            Icon={content.Icon}
                            size="lg"
                            eager
                            className="aspect-[4/3] w-full rounded-3xl ring-1 ring-white/10"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
