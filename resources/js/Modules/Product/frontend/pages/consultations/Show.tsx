import { Head, usePage } from '@inertiajs/react';

import ConsultationDeliverables from '@/Modules/Product/frontend/components/consultations/ConsultationDeliverables';
import ConsultationHero from '@/Modules/Product/frontend/components/consultations/ConsultationHero';
import ConsultationOthers from '@/Modules/Product/frontend/components/consultations/ConsultationOthers';
import { useConsultationContent } from '@/Modules/Product/frontend/composables/consultations/useConsultationContent';
import type { ConsultationShowProps } from '@/Modules/Product/frontend/types/consultations/consultation';

export default function ConsultationShow() {
    const { consultation, others } = usePage<ConsultationShowProps>().props;
    const content = useConsultationContent(consultation);

    return (
        <>
            <Head title={consultation.seo_meta_title || consultation.name}>
                {content.summary && (
                    <meta name="description" content={content.summary} />
                )}
            </Head>

            <ConsultationHero consultation={consultation} content={content} />
            <ConsultationDeliverables content={content} />
            <ConsultationOthers others={others} />
        </>
    );
}
