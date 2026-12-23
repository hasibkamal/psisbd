import { router } from '@inertiajs/react';
import { useCallback, useState } from 'react';

import type {
    ContactUsFormErrors,
    ContactUsFormField,
    ContactUsFormValues,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

/** Field order, used to focus the first invalid field. */
const FIELDS: ContactUsFormField[] = [
    'topic',
    'name',
    'company',
    'email',
    'phone',
    'message',
];

export const MESSAGE_MIN_LENGTH = 20;
export const MESSAGE_MAX_LENGTH = 2000;

const EMPTY_VALUES: ContactUsFormValues = {
    topic: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
};

function validateField(
    field: ContactUsFormField,
    values: ContactUsFormValues,
): string | undefined {
    const value = values[field].trim();

    switch (field) {
        case 'topic':
            return value ? undefined : 'Choose what your message is about.';
        case 'name':
            return value.length >= 2 ? undefined : 'Enter your full name.';
        case 'email':
            return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
                ? undefined
                : 'Enter a valid email address.';
        case 'phone':
            return !value || /^\+?[\d\s()-]{7,20}$/.test(value)
                ? undefined
                : 'Enter a valid phone number.';
        case 'message':
            if (value.length < MESSAGE_MIN_LENGTH) {
                return `Tell us a little more, at least ${MESSAGE_MIN_LENGTH} characters.`;
            }

            return value.length > MESSAGE_MAX_LENGTH
                ? `Keep your message under ${MESSAGE_MAX_LENGTH} characters.`
                : undefined;
        default:
            return undefined;
    }
}

/**
 * State for the single-step contact form.
 *
 * A valid submit posts to `ContactController@store` (saved in the `contacts` table for the admin
 * panel); success opens the thank-you popup, and server validation errors appear on their fields.
 *
 * Errors appear when a field loses focus or on submit, clear as soon as the visitor edits the
 * field, and the first invalid field receives focus so keyboard and screen-reader users land on it.
 *
 * `initialTopic` pre-selects a topic chip, e.g. when a service page links to `/contact?topic=services`.
 */
export function useContactForm(initialTopic = '') {
    const [values, setValues] = useState<ContactUsFormValues>(() => ({
        ...EMPTY_VALUES,
        topic: initialTopic,
    }));
    const [errors, setErrors] = useState<ContactUsFormErrors>({});
    const [submitted, setSubmitted] = useState(false);
    const [processing, setProcessing] = useState(false);

    const setValue = useCallback((field: ContactUsFormField, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        setErrors((current) =>
            current[field] ? { ...current, [field]: undefined } : current,
        );
    }, []);

    /** Validates one field when it loses focus, but only once something was typed. */
    const touch = useCallback(
        (field: ContactUsFormField) => {
            if (!values[field].trim()) {
                return;
            }

            const message = validateField(field, values);
            setErrors((current) => ({ ...current, [field]: message }));
        },
        [values],
    );

    const focusField = useCallback((field: ContactUsFormField) => {
        requestAnimationFrame(() =>
            document
                .querySelector<HTMLElement>(`[data-contact-field="${field}"]`)
                ?.focus(),
        );
    }, []);

    const submit = useCallback(() => {
        if (processing) {
            return;
        }

        const nextErrors: ContactUsFormErrors = {};

        for (const field of FIELDS) {
            const message = validateField(field, values);

            if (message) {
                nextErrors[field] = message;
            }
        }

        setErrors(nextErrors);

        const firstInvalid = FIELDS.find((field) => nextErrors[field]);

        if (firstInvalid) {
            focusField(firstInvalid);

            return;
        }

        router.post(
            '/contact',
            { ...values },
            {
                preserveScroll: true,
                preserveState: true,
                onStart: () => setProcessing(true),
                onSuccess: () => setSubmitted(true),
                onError: (serverErrors) => {
                    setErrors(serverErrors as ContactUsFormErrors);

                    const firstServerInvalid = FIELDS.find(
                        (field) => serverErrors[field],
                    );

                    if (firstServerInvalid) {
                        focusField(firstServerInvalid);
                    }
                },
                onFinish: () => setProcessing(false),
            },
        );
    }, [values, processing, focusField]);

    /** Closes the popup. */
    const close = useCallback(() => setSubmitted(false), []);

    /** Clears the form for a new message, once the popup has finished closing. */
    const reset = useCallback(() => {
        setValues(EMPTY_VALUES);
        setErrors({});
    }, []);

    return {
        values,
        errors,
        submitted,
        processing,
        setValue,
        touch,
        submit,
        close,
        reset,
    };
}
