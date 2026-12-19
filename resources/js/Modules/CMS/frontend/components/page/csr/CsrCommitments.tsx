import AboutUsSectionHeading from '@/Modules/CMS/frontend/components/page/about-us/AboutUsSectionHeading';
import type { Csr } from '@/Modules/CMS/frontend/types/page/csr/csr';

type CsrCommitmentsProps = Pick<Csr, 'siteName' | 'commitments'>;

/** Numbered commitments on the charcoal band: stacked on phones, two columns from `sm`, four from `lg`. */
export default function CsrCommitments({
    siteName,
    commitments,
}: CsrCommitmentsProps) {
    return (
        <section
            aria-labelledby="csr-commitments"
            className="mt-16 rounded-sm bg-gray-900 px-5 py-10 sm:mt-20 sm:px-10 sm:py-14 lg:mt-32 lg:px-14"
        >
            <AboutUsSectionHeading
                id="csr-commitments"
                tone="dark"
                title="Putting it into practice"
                description={`Responsibility is built into how ${siteName} works, not added on top. Here is how it shows up on every order.`}
            />

            <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-10">
                {commitments.map(({ id, title, description }, index) => (
                    <li
                        key={id}
                        className="min-w-0 border-t border-primary/40 pt-5"
                    >
                        <span className="font-mono text-xs tracking-[0.08em] text-primary tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="mt-3 text-base font-semibold text-white">
                            {title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-400">
                            {description}
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
