import { Head, usePage } from '@inertiajs/react';

import ServiceHero from '@/Modules/Product/frontend/components/services/ServiceHero';
import ServiceOthers from '@/Modules/Product/frontend/components/services/ServiceOthers';
import ServiceScope from '@/Modules/Product/frontend/components/services/ServiceScope';
import { useServiceContent } from '@/Modules/Product/frontend/composables/services/useServiceContent';
import type { ServiceShowProps } from '@/Modules/Product/frontend/types/services/service';

export default function ServiceShow() {
    const { service, others } = usePage<ServiceShowProps>().props;
    const content = useServiceContent(service);

    return (
        <>
            <Head title={service.seo_meta_title || service.name}>
                {content.summary && (
                    <meta name="description" content={content.summary} />
                )}
            </Head>

            <ServiceHero service={service} content={content} />
            <ServiceScope content={content} />
            <ServiceOthers others={others} />
        </>
    );
}
