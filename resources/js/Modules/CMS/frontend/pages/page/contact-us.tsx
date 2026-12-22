import { Head } from '@inertiajs/react';

import ContactUsForm from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsForm';
import ContactUsHero from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsHero';
import ContactUsLocation from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsLocation';
import ContactUsRoutes from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsRoutes';
import { useContactUs } from '@/Modules/CMS/frontend/composables/page/contact-us/useContactUs';

export default function FrontendPageContactUs() {
    const contact = useContactUs();

    return (
        <>
            <Head title="Contact Us">
                <meta
                    name="description"
                    content={`Contact ${contact.siteName} about equipment supply, engineering services or consultations.`}
                />
            </Head>

            {/* Header buttons are for one-tap actions only: call and email. */}
            <ContactUsHero
                channels={contact.channels.filter(
                    (channel) => channel.id !== 'address',
                )}
                heroImage={contact.heroImage}
            />

            <div className="bg-background">
                <div className="mx-auto max-w-screen-2xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-10">
                    {/* Form first (the header already offers Call / Email); the sidebar follows on phones. */}
                    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:col-span-8">
                            <ContactUsForm topics={contact.topics} />
                        </div>
                        <div className="lg:col-span-4">
                            <div className="lg:sticky lg:top-28">
                                <ContactUsRoutes
                                    channels={contact.channels}
                                    socials={contact.socials}
                                    nextSteps={contact.nextSteps}
                                    sideImage={contact.sideImage}
                                />
                            </div>
                        </div>
                    </div>

                    {contact.office && (
                        <div className="mt-6 lg:mt-8">
                            <ContactUsLocation
                                siteName={contact.siteName}
                                office={contact.office}
                            />
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
