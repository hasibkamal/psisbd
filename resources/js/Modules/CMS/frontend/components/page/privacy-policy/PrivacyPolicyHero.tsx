import { CalendarDays } from 'lucide-react';

import type { PrivacyPolicy } from '@/Modules/CMS/frontend/types/page/privacy-policy/privacy-policy';

type PrivacyPolicyHeroProps = Pick<PrivacyPolicy, 'lastUpdated'>;

export default function PrivacyPolicyHero({
    lastUpdated,
}: PrivacyPolicyHeroProps) {
    return (
        <section className="relative isolate mt-4 overflow-hidden rounded-sm bg-gray-950 px-5 py-10 sm:mt-5 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            {/* Accent rule, fading grid lines, and a soft brand glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-primary"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] [mask-image:linear-gradient(to_left,black,transparent_85%)] [background-size:40px_40px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-32 -right-10 -z-10 size-80 rounded-full bg-primary/20 blur-3xl"
            />

            <div className="max-w-2xl">
                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                    Privacy Policy
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-gray-300 sm:mt-4 sm:text-base">
                    What we collect, why we collect it, who we share it with,
                    and the choices you have.
                </p>
                <p className="mt-6 inline-flex flex-wrap items-center gap-x-2 gap-y-1 border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300">
                    <CalendarDays className="size-3.5 text-primary-300" />
                    Last updated
                    <time
                        dateTime={lastUpdated.dateTime}
                        className="font-medium text-white"
                    >
                        {lastUpdated.label}
                    </time>
                </p>
            </div>
        </section>
    );
}
