import { Check } from 'lucide-react';

import { cn } from '@/Core/Shared/utils/utils';
import type {
    ContactUs,
    ContactUsFormField,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsTopicStepProps extends Pick<ContactUs, 'topics'> {
    value: string;
    error?: string;
    onValueChange: (field: ContactUsFormField, value: string) => void;
}

/** First step: a radio group of topic tiles built on native inputs, so arrow keys and screen readers work as expected. */
export default function ContactUsTopicStep({
    topics,
    value,
    error,
    onValueChange,
}: ContactUsTopicStepProps) {
    return (
        <fieldset aria-describedby={error ? 'contact-topic-error' : undefined}>
            <legend className="text-base font-semibold text-gray-950">
                What is your message about?
            </legend>

            <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {topics.map(({ id, label, Icon }, index) => {
                    const checked = value === id;

                    return (
                        <label
                            key={id}
                            className={cn(
                                'flex cursor-pointer items-center gap-3 border p-3 transition-colors duration-200 has-focus-visible:ring-2 has-focus-visible:ring-primary/40',
                                checked
                                    ? 'border-primary bg-linear-to-br from-primary/10 via-white to-white shadow-sm shadow-electric-500/10'
                                    : 'border-gray-200 hover:border-gray-400',
                            )}
                        >
                            <input
                                type="radio"
                                name="topic"
                                value={id}
                                checked={checked}
                                onChange={() => onValueChange('topic', id)}
                                data-contact-field={
                                    index === 0 ? 'topic' : undefined
                                }
                                className="sr-only"
                            />
                            <span
                                className={cn(
                                    'flex size-9 shrink-0 items-center justify-center transition-colors duration-200',
                                    checked
                                        ? 'bg-linear-to-br from-primary to-electric-600 text-white'
                                        : 'bg-gray-100 text-gray-700',
                                )}
                            >
                                <Icon className="size-4" />
                            </span>
                            <span className="min-w-0 flex-1 text-sm font-medium text-gray-950">
                                {label}
                            </span>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    'flex size-4 shrink-0 items-center justify-center border',
                                    checked
                                        ? 'border-electric-600 bg-electric-600 text-white'
                                        : 'border-gray-300',
                                )}
                            >
                                {checked && (
                                    <Check className="size-3" strokeWidth={3} />
                                )}
                            </span>
                        </label>
                    );
                })}
            </div>

            {error && (
                <p
                    id="contact-topic-error"
                    className="mt-3 text-sm text-red-600"
                >
                    {error}
                </p>
            )}
        </fieldset>
    );
}
