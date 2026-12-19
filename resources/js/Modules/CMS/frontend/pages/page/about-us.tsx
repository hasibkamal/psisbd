import { Head } from '@inertiajs/react';

import AboutUsAudiences from '@/Modules/CMS/frontend/components/page/about-us/AboutUsAudiences';
import AboutUsCapabilities from '@/Modules/CMS/frontend/components/page/about-us/AboutUsCapabilities';
import AboutUsHero from '@/Modules/CMS/frontend/components/page/about-us/AboutUsHero';
import AboutUsIndustries from '@/Modules/CMS/frontend/components/page/about-us/AboutUsIndustries';
import AboutUsMessage from '@/Modules/CMS/frontend/components/page/about-us/AboutUsMessage';
import AboutUsPrinciples from '@/Modules/CMS/frontend/components/page/about-us/AboutUsPrinciples';
import AboutUsProcess from '@/Modules/CMS/frontend/components/page/about-us/AboutUsProcess';
import PageBreadcrumb from '@/Modules/CMS/frontend/components/page/shared/PageBreadcrumb';
import { useAboutUs } from '@/Modules/CMS/frontend/composables/page/about-us/useAboutUs';

export default function FrontendPageAboutUs() {
    const about = useAboutUs();

    return (
        <>
            <Head title="About Us" />
            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:pb-32">
                    <PageBreadcrumb label="About Us" />

                    <AboutUsHero
                        siteName={about.siteName}
                        stats={about.stats}
                    />
                    <AboutUsCapabilities
                        siteName={about.siteName}
                        featuredCapability={about.featuredCapability}
                        capabilities={about.capabilities}
                    />
                    <AboutUsProcess
                        siteName={about.siteName}
                        steps={about.steps}
                    />
                    <AboutUsAudiences
                        siteName={about.siteName}
                        audiences={about.audiences}
                    />
                    <AboutUsIndustries
                        siteName={about.siteName}
                        industries={about.industries}
                    />
                    <AboutUsPrinciples
                        siteName={about.siteName}
                        principles={about.principles}
                    />
                    <AboutUsMessage message={about.message} />
                </div>
            </div>
        </>
    );
}
