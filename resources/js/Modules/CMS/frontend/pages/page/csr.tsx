import { Head } from '@inertiajs/react';

import CsrCallToAction from '@/Modules/CMS/frontend/components/page/csr/CsrCallToAction';
import CsrCommitments from '@/Modules/CMS/frontend/components/page/csr/CsrCommitments';
import CsrFocusAreas from '@/Modules/CMS/frontend/components/page/csr/CsrFocusAreas';
import CsrHero from '@/Modules/CMS/frontend/components/page/csr/CsrHero';
import PageBreadcrumb from '@/Modules/CMS/frontend/components/page/shared/PageBreadcrumb';
import { useCsr } from '@/Modules/CMS/frontend/composables/page/csr/useCsr';

export default function FrontendPageCsr() {
    const csr = useCsr();

    return (
        <>
            <Head title="Corporate Social Responsibility" />
            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-screen-2xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:pb-32">
                    <PageBreadcrumb label="Corporate Social Responsibility" />

                    <CsrHero siteName={csr.siteName} />
                    <CsrFocusAreas focusAreas={csr.focusAreas} />
                    <CsrCommitments
                        siteName={csr.siteName}
                        commitments={csr.commitments}
                    />
                    <CsrCallToAction
                        primaryCta={csr.primaryCta}
                        secondaryCta={csr.secondaryCta}
                    />
                </div>
            </div>
        </>
    );
}
