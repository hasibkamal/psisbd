import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsProcessProps = Pick<AboutUs, 'siteName' | 'steps'>;

/**
 * Process rail on the page's charcoal band: filled orange nodes joined by an orange line
 * that fades as it runs, down on phones and across from `lg`.
 */
export default function AboutUsProcess({
    siteName,
    steps,
}: AboutUsProcessProps) {
    return (
        <section
            aria-labelledby="about-process"
            className="mt-16 rounded-sm bg-gray-900 px-5 py-10 sm:mt-20 sm:px-10 sm:py-14 lg:mt-32 lg:px-14"
        >
            <AboutUsSectionHeading
                id="about-process"
                tone="dark"
                title="How buying works"
                description={`Whether you order from the catalogue or ask for a quotation, every purchase on ${siteName} follows the same clear path.`}
            />

            <ol className="mt-10 grid grid-cols-1 lg:mt-12 lg:grid-cols-4">
                {steps.map(({ id, title, description }) => (
                    <li
                        key={id}
                        className="group relative min-w-0 pb-9 pl-9 last:pb-0 lg:pt-10 lg:pr-8 lg:pb-0 lg:pl-0"
                    >
                        {/* Connector to the next step; hidden after the last one */}
                        <span
                            aria-hidden="true"
                            className="absolute top-4.5 bottom-0 left-1.5 w-0.5 bg-linear-to-b from-primary to-primary/20 group-last:hidden lg:top-1.5 lg:right-0 lg:bottom-auto lg:left-6 lg:h-0.5 lg:w-auto lg:bg-linear-to-r"
                        />
                        {/* Orange node with a charcoal inset; the inset closes on hover to fill it */}
                        <span
                            aria-hidden="true"
                            className="absolute top-0.5 left-0 size-3.75 border-2 border-primary bg-primary shadow-[inset_0_0_0_3px_var(--color-gray-900),0_0_0_4px_color-mix(in_oklab,var(--color-primary)_18%,transparent)] transition-shadow duration-200 group-hover:shadow-[inset_0_0_0_0_var(--color-gray-900),0_0_0_4px_color-mix(in_oklab,var(--color-primary)_18%,transparent)] lg:top-0"
                        />
                        <h3 className="text-base leading-5 font-semibold text-white">
                            {title}
                        </h3>
                        <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
                            {description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
