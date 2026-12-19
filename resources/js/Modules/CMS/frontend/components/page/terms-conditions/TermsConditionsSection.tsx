import type { TermsConditionsSection as TermsConditionsSectionData } from '@/Modules/CMS/frontend/types/page/terms-conditions/terms-conditions';

interface TermsConditionsSectionProps {
    section: TermsConditionsSectionData;
}

export default function TermsConditionsSection({
    section,
}: TermsConditionsSectionProps) {
    const { id, title, content } = section;
    const headingId = `${id}-heading`;

    return (
        // Scroll margin is the sticky header's height at each breakpoint (109px,
        // 65px from `md`, 125px from `lg`) minus 1px, so a jumped-to section
        // starts right under the header with its top border tucked beneath it.
        <section
            id={id}
            aria-labelledby={headingId}
            className="scroll-mt-27 border-t border-gray-200 px-5 py-8 first:border-t-0 sm:px-8 sm:py-10 md:scroll-mt-16 lg:scroll-mt-31 lg:px-10"
        >
            <h2
                id={headingId}
                className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl"
            >
                {title}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-gray-600 sm:text-[15px]">
                {content}
            </div>
        </section>
    );
}
