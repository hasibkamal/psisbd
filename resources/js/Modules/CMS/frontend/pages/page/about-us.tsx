import { Head } from '@inertiajs/react';

import AboutUsCapabilities from '@/Modules/CMS/frontend/components/page/about-us/AboutUsCapabilities';
import AboutUsHero from '@/Modules/CMS/frontend/components/page/about-us/AboutUsHero';
import AboutUsProcess from '@/Modules/CMS/frontend/components/page/about-us/AboutUsProcess';
import { useAboutUs } from '@/Modules/CMS/frontend/composables/page/about-us/useAboutUs';

export default function FrontendPageAboutUs() {
    const about = useAboutUs();

    return (
        <>
            <Head title="About Us">
                <meta
                    name="description"
                    content={`${about.siteName}: electrical, instrumentation and automation engineering services, consultations and equipment supply in Bangladesh.`}
                />
            </Head>

            <AboutUsHero
                siteName={about.siteName}
                summary={about.summary}
                images={about.images}
            />
            <AboutUsCapabilities
                story={about.story}
                facts={about.facts}
                scopes={about.scopes}
                scopeSummary={about.scopeSummary}
                images={about.images}
            />
            <AboutUsProcess steps={about.steps} />
        </>
    );
}
