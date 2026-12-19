import { Check } from 'lucide-react';

import { cn } from '@/Core/Shared/utils/utils';
import { CONTACT_FORM_STEPS } from '@/Modules/CMS/frontend/composables/page/contact-us/useContactForm';
import type { ContactUsFormStep } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsFormProgressProps {
    stepIndex: number;
    onSelect: (step: ContactUsFormStep) => void;
}

/** Segmented step tracker; completed steps can be revisited, later ones stay locked until reached. */
export default function ContactUsFormProgress({
    stepIndex,
    onSelect,
}: ContactUsFormProgressProps) {
    return (
        <ol className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {CONTACT_FORM_STEPS.map(({ id, label }, index) => {
                const isDone = index < stepIndex;
                const isCurrent = index === stepIndex;

                return (
                    <li key={id} className="min-w-0">
                        <button
                            type="button"
                            onClick={() => onSelect(id)}
                            disabled={index > stepIndex}
                            aria-current={isCurrent ? 'step' : undefined}
                            className="group block w-full cursor-pointer text-left focus-visible:outline-none disabled:cursor-default"
                        >
                            <span className="block h-1 bg-gray-200">
                                <span
                                    className={cn(
                                        'block h-full transition-[width] duration-300',
                                        isDone && 'w-full bg-gray-950',
                                        isCurrent &&
                                            'w-full bg-linear-to-r from-primary to-electric-500',
                                        !isDone && !isCurrent && 'w-0',
                                    )}
                                />
                            </span>
                            <span
                                className={cn(
                                    'mt-2 flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase group-focus-visible:underline',
                                    isCurrent && 'text-gray-950',
                                    isDone && 'text-gray-600',
                                    !isDone && !isCurrent && 'text-gray-400',
                                )}
                            >
                                {isDone && (
                                    <Check
                                        className="size-3 text-primary-700"
                                        strokeWidth={3}
                                    />
                                )}
                                {label}
                            </span>
                        </button>
                    </li>
                );
            })}
        </ol>
    );
}
