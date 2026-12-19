import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { Csr } from '@/Modules/CMS/frontend/types/page/csr/csr';

type CsrFocusAreasProps = Pick<Csr, 'focusAreas'>;

/** Focus areas in one hairline frame: stacked on phones, two columns from `sm`, three from `lg`. */
export default function CsrFocusAreas({ focusAreas }: CsrFocusAreasProps) {
    return (
        <section
            aria-labelledby="csr-focus"
            className="mt-16 sm:mt-20 lg:mt-32"
        >
            <AboutUsSectionHeading
                id="csr-focus"
                title="Where we focus"
                description="Our responsibility goes beyond the order. These are the areas where we believe a marketplace like ours can make a real difference."
            />

            <div className="relative mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-gray-200 bg-gray-200 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
                {/* Amber hairline across the top edge of the frame */}
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-0.5 bg-linear-to-r from-primary via-primary/40 to-transparent"
                />
                {focusAreas.map(({ id, title, description, Icon }) => (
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
