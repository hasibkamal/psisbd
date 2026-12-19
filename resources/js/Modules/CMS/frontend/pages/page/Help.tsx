import { Head } from '@inertiajs/react';

import HelpContactCard from '@/Modules/CMS/frontend/components/page/help/HelpContactCard';
import HelpFaqSection from '@/Modules/CMS/frontend/components/page/help/HelpFaqSection';
import HelpHero from '@/Modules/CMS/frontend/components/page/help/HelpHero';
import HelpTopicGrid from '@/Modules/CMS/frontend/components/page/help/HelpTopicGrid';
import PageBreadcrumb from '@/Modules/CMS/frontend/components/page/shared/PageBreadcrumb';
import { useHelpCenter } from '@/Modules/CMS/frontend/composables/page/help/useHelpCenter';

export default function FrontendPageHelp() {
    const { topics, supportEmail, supportPhone } = useHelpCenter();

    return (
        <>
            <Head title="Help Center" />
            <div className="min-h-screen bg-background">
                <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
                    <PageBreadcrumb label="Help Center" />

                    <HelpHero />

                    <HelpTopicGrid topics={topics} />

                    <div className="mt-10 space-y-10 sm:mt-14 sm:space-y-12">
                        {topics.map((topic) => (
                            <HelpFaqSection key={topic.id} topic={topic} />
                        ))}
                    </div>

                    <HelpContactCard
                        email={supportEmail}
                        phone={supportPhone}
                    />
                </div>
            </div>
        </>
    );
}
