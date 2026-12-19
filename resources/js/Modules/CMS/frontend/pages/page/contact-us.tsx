import { Head } from '@inertiajs/react';

import ContactUsForm from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsForm';
import ContactUsHero from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsHero';
import ContactUsLocation from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsLocation';
import ContactUsRoutes from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsRoutes';
import PageBreadcrumb from '@/Modules/CMS/frontend/components/page/shared/PageBreadcrumb';
import { useContactUs } from '@/Modules/CMS/frontend/composables/page/contact-us/useContactUs';

export default function FrontendPageContactUs() {
    const contact = useContactUs();

    return (
        <>
            <Head title="Contact Us" />
            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-screen-2xl px-4 pt-5 pb-16 sm:px-6 sm:pt-8 sm:pb-20 lg:px-8 lg:pb-32">
                    <PageBreadcrumb label="Contact Us" />

                    <ContactUsHero
                        siteName={contact.siteName}
                        channels={contact.channels}
                    />

                    <div className="mt-16 grid grid-cols-1 gap-10 sm:mt-20 lg:mt-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,38rem)] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,44rem)]">
                        <ContactUsRoutes routes={contact.routes} />
                        <ContactUsForm topics={contact.topics} />
                    </div>

                    {contact.office && (
                        <ContactUsLocation
                            siteName={contact.siteName}
                            office={contact.office}
                        />
                    )}
                </div>
            </div>
        </>
    );
}
