import { Headphones } from 'lucide-react';

export default function HelpHero() {
    return (
        <section className="relative isolate mt-4 overflow-hidden rounded-sm bg-linear-to-br from-gray-950 via-gray-900 to-gray-900 px-5 py-10 text-center sm:mt-5 sm:px-10 sm:py-14 lg:py-16">
            {/* Brand glows and a faded dot grid for depth behind the copy */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-primary/30 blur-3xl sm:size-96"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-36 -left-24 -z-10 size-72 rounded-full bg-primary-700/20 blur-3xl sm:size-96"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)] [background-size:22px_22px]"
            />

            <span className="inline-flex items-center gap-1.5 border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-primary-300 uppercase">
                <Headphones className="size-3.5" />
                Help Center
            </span>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
                How can we help?
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:mt-4 sm:text-base">
                Browse the topics below for answers about ordering, quotations,
                payments and your account or contact our team directly.
            </p>
        </section>
    );
}
