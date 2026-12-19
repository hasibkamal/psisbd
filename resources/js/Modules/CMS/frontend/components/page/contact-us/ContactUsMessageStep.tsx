import { cn } from '@/Core/Shared/utils/utils';
import {
    contactInputClass,
    contactInputStateClass,
} from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsField';
import {
    MESSAGE_MAX_LENGTH,
    MESSAGE_MIN_LENGTH,
} from '@/Modules/CMS/frontend/composables/page/contact-us/useContactForm';
import type {
    ContactUsFormErrors,
    ContactUsFormField,
    ContactUsFormValues,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

interface ContactUsMessageStepProps {
    topicLabel: string;
    values: ContactUsFormValues;
    errors: ContactUsFormErrors;
    onValueChange: (field: ContactUsFormField, value: string) => void;
    onChangeTopic: () => void;
}

/** Final step: the message itself, with the chosen topic restated so a wrong pick is easy to spot. */
export default function ContactUsMessageStep({
    topicLabel,
    values,
    errors,
    onValueChange,
    onChangeTopic,
}: ContactUsMessageStepProps) {
    const length = values.message.trim().length;

    return (
        <fieldset>
            <legend className="text-base font-semibold text-gray-950">
                What would you like to tell us?
            </legend>

            <div className="mt-4 flex flex-wrap items-center gap-2 border border-gray-200 bg-gray-50 px-3 py-2.5">
                <span className="font-mono text-[11px] tracking-wider text-gray-500 uppercase">
                    Topic
                </span>
                <span className="text-sm font-medium text-gray-950">
                    {topicLabel}
                </span>
                <button
                    type="button"
                    onClick={onChangeTopic}
                    className="ml-auto cursor-pointer text-sm font-semibold text-gray-950 underline decoration-gray-300 underline-offset-4 transition-colors hover:decoration-primary focus-visible:decoration-primary focus-visible:outline-none"
                >
                    Change
                </button>
            </div>

            <div className="mt-4">
                <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-gray-950"
                >
                    Message
                    <span aria-hidden="true" className="text-primary-700">
                        {' '}
                        *
                    </span>
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    data-contact-field="message"
                    rows={6}
                    required
                    maxLength={MESSAGE_MAX_LENGTH}
                    value={values.message}
                    placeholder="Include product names, quantities or order references if you have them."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby="contact-message-hint"
                    onChange={(event) =>
                        onValueChange('message', event.target.value)
                    }
                    className={cn(
                        contactInputClass,
                        'block min-h-40 resize-y py-2.5 leading-relaxed',
                        contactInputStateClass(errors.message),
                    )}
                />
                <div
                    id="contact-message-hint"
                    className="mt-1.5 flex items-start justify-between gap-3 text-xs"
                >
                    <p
                        className={
                            errors.message ? 'text-red-600' : 'text-gray-500'
                        }
                    >
                        {errors.message ??
                            `At least ${MESSAGE_MIN_LENGTH} characters.`}
                    </p>
                    <p className="shrink-0 text-gray-500 tabular-nums">
                        {length}/{MESSAGE_MAX_LENGTH}
                    </p>
                </div>
            </div>
        </fieldset>
    );
}
