import { Check, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface ContactUsFormSuccessProps {
    name: string;
    email: string;
    onReset: () => void;
}

/** Confirmation shown after a valid submit; focus moves to it so the change is announced. */
export default function ContactUsFormSuccess({
    name,
    email,
    onReset,
}: ContactUsFormSuccessProps) {
    const headingRef = useRef<HTMLHeadingElement>(null);
    const firstName = name.trim().split(/\s+/)[0];

    useEffect(() => {
        headingRef.current?.focus();
    }, []);

    return (
        <div
            role="status"
            className="animate-in px-5 py-12 text-center duration-300 fade-in sm:px-8 sm:py-16"
        >
            <span className="mx-auto flex size-12 items-center justify-center bg-linear-to-br from-primary to-electric-600 text-white shadow-lg shadow-electric-500/25">
                <Check className="size-6" strokeWidth={2.5} />
            </span>
            <h3
                ref={headingRef}
                tabIndex={-1}
                className="mt-5 text-lg font-semibold tracking-tight text-gray-950 focus:outline-none sm:text-xl"
            >
                Thanks, {firstName}. We’ve got your message.
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-gray-600">
                Our team will get back to you at{' '}
                <span className="font-medium wrap-anywhere text-gray-950">
                    {email.trim()}
                </span>
                .
            </p>
            <button
                type="button"
                onClick={onReset}
                className="mt-7 inline-flex h-10 cursor-pointer items-center gap-2 border border-gray-300 px-4 text-sm font-semibold text-gray-950 transition-colors hover:border-gray-950 focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
            >
                <RotateCcw className="size-4" />
                Send another message
            </button>
        </div>
    );
}
