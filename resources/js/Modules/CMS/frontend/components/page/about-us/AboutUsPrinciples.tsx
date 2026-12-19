import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { AboutUs } from '@/Modules/CMS/frontend/types/page/about-us/about-us';

type AboutUsPrinciplesProps = Pick<AboutUs, 'siteName' | 'principles'>;

/** Four principles in one hairline frame: stacked on phones, 2 x 2 from `sm`, a single row from `lg`. */
export default function AboutUsPrinciples({
    siteName,
    principles,
}: AboutUsPrinciplesProps) {
    return (
        <section
            aria-labelledby="about-principles"
            className="mt-16 sm:mt-20 lg:mt-32"
        >
            <AboutUsSectionHeading
                id="about-principles"
                title={`Why businesses choose ${siteName}`}
                description="The way we run the marketplace comes down to a few commitments we hold ourselves to on every order."
            />

            <div className="relative mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-gray-200 bg-gray-200 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
                {/* Amber hairline across the top edge of the frame */}
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-0.5 bg-linear-to-r from-primary via-primary/40 to-transparent"
                />
                {principles.map(({ id, title, description, Icon }) => (
                    <div
                        key={id}
                        className="group flex min-w-0 flex-col bg-white p-6 sm:p-8"
                    >
                        <Icon
                            className="size-7 text-gray-950 transition-colors duration-200 group-hover:text-primary"
                            strokeWidth={1.5}
                        />
                        <h3 className="mt-6 text-base font-semibold text-gray-950">
                            {title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-600">
                            {description}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}
