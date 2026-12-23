import { usePage } from '@inertiajs/react';
import { Send } from 'lucide-react';
import { createElement } from 'react';

import ContactUsField, {
    contactInputClass,
    contactInputStateClass,
} from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsField';
import ContactUsFormSuccess from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsFormSuccess';
import { contactGradientButtonClass } from '@/Modules/CMS/frontend/components/page/contact-us/ContactUsGradient';
import {
    MESSAGE_MAX_LENGTH,
    useContactForm,
} from '@/Modules/CMS/frontend/composables/page/contact-us/useContactForm';
import type { ContactUs } from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

type ContactUsFormProps = Pick<ContactUs, 'topics'>;

/**
 * One short form (NN/g: ask only what is needed to reply): a topic, name, company, email,
 * phone and the message. Required fields carry an asterisk and optional ones say so (Baymard).
 * A valid submit opens the thank-you popup. A known `?topic=` in the URL pre-selects that chip.
 */
export default function ContactUsForm({ topics }: ContactUsFormProps) {
    const { url } = usePage();
    const requestedTopic =
        new URLSearchParams(url.split('?')[1] ?? '').get('topic') ?? '';
    const initialTopic = topics.some((topic) => topic.id === requestedTopic)
        ? requestedTopic
        : '';

    const {
        values,
        errors,
        submitted,
        processing,
        setValue,
        touch,
        submit,
        close,
        reset,
    } = useContactForm(initialTopic);

    return (
        <section
            aria-labelledby="contact-form-title"
            className="rounded-3xl bg-white ring-1 ring-gray-200/80"
        >
            <form
                noValidate
                onSubmit={(event) => {
                    event.preventDefault();
                    submit();
                }}
                className="p-6 sm:p-8 lg:p-10"
            >
                <h2
                    id="contact-form-title"
                    className="text-2xl font-bold tracking-tight text-gray-900"
                >
                    Send us a message
                </h2>

                {/* Topic: a radio group styled as pills. */}
                <fieldset
                    className="mt-8"
                    aria-describedby={
                        errors.topic ? 'contact-topic-error' : undefined
                    }
                >
                    <legend className="text-sm font-medium text-gray-900">
                        What is it about?
                        <span aria-hidden="true" className="text-electric-600">
                            {' '}
                            *
                        </span>
                    </legend>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {topics.map((topic, index) => {
                            const selected = values.topic === topic.id;

                            return (
                                <label
                                    key={topic.id}
                                    className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 transition-colors duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/50 ${
                                        selected
                                            ? 'bg-primary text-white ring-primary'
                                            : errors.topic
                                              ? 'bg-red-50/40 text-gray-700 ring-red-300 hover:ring-red-400'
                                              : 'bg-white text-gray-700 ring-gray-200 hover:text-primary hover:ring-primary/40'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="topic"
                                        value={topic.id}
                                        checked={selected}
                                        onChange={() =>
                                            setValue('topic', topic.id)
                                        }
                                        data-contact-field={
                                            index === 0 ? 'topic' : undefined
                                        }
                                        className="sr-only"
                                    />
                                    {createElement(topic.Icon, {
                                        'aria-hidden': true,
                                        className: `h-4 w-4 shrink-0 ${selected ? 'text-electric-300' : 'text-primary'}`,
                                    })}
                                    {topic.label}
                                </label>
                            );
                        })}
                    </div>
                    {errors.topic && (
                        <p
                            id="contact-topic-error"
                            className="mt-2 text-xs text-red-600"
                        >
                            {errors.topic}
                        </p>
                    )}
                </fieldset>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <ContactUsField
                        field="name"
                        label="Full name"
                        required
                        autoComplete="name"
                        value={values.name}
                        error={errors.name}
                        onValueChange={setValue}
                        onFieldBlur={touch}
                    />
                    <ContactUsField
                        field="company"
                        label="Company"
                        autoComplete="organization"
                        value={values.company}
                        error={errors.company}
                        onValueChange={setValue}
                        onFieldBlur={touch}
                    />
                    <ContactUsField
                        field="email"
                        label="Email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        value={values.email}
                        error={errors.email}
                        onValueChange={setValue}
                        onFieldBlur={touch}
                    />
                    <ContactUsField
                        field="phone"
                        label="Phone"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={values.phone}
                        error={errors.phone}
                        onValueChange={setValue}
                        onFieldBlur={touch}
                    />
                </div>

                <div className="mt-5">
                    <label
                        htmlFor="contact-message"
                        className="text-sm font-medium text-gray-900"
                    >
                        Message
                        <span aria-hidden="true" className="text-electric-600">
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
                        placeholder="Describe the equipment, site or problem. Include the make, model or part number if you have it."
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                            errors.message ? 'contact-message-error' : undefined
                        }
                        onChange={(event) =>
                            setValue('message', event.target.value)
                        }
                        onBlur={() => touch('message')}
                        className={`${contactInputClass} resize-y py-3 leading-relaxed ${contactInputStateClass(errors.message)}`}
                    />
                    {errors.message && (
                        <p
                            id="contact-message-error"
                            className="mt-1.5 text-xs text-red-600"
                        >
                            {errors.message}
                        </p>
                    )}
                </div>

                <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
                    <button
                        type="submit"
                        disabled={processing}
                        aria-busy={processing}
                        className={`group h-12 w-full px-7 text-sm disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:text-base ${contactGradientButtonClass}`}
                    >
                        {processing ? 'Sending…' : 'Send message'}
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                </div>
            </form>

            <ContactUsFormSuccess
                open={submitted}
                name={values.name}
                onClose={close}
                onClosed={reset}
            />
        </section>
    );
}
