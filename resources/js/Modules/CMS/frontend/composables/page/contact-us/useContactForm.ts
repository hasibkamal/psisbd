import { useCallback, useState } from 'react';

import type {
    ContactUsFormErrors,
    ContactUsFormField,
    ContactUsFormStep,
    ContactUsFormValues,
} from '@/Modules/CMS/frontend/types/page/contact-us/contact-us';

export const CONTACT_FORM_STEPS: { id: ContactUsFormStep; label: string }[] = [
    { id: 'topic', label: 'Topic' },
    { id: 'details', label: 'Details' },
    { id: 'message', label: 'Message' },
];

const STEP_FIELDS: Record<ContactUsFormStep, ContactUsFormField[]> = {
    topic: ['topic'],
    details: ['name', 'email', 'phone', 'company'],
    message: ['message'],
};

export const MESSAGE_MIN_LENGTH = 20;
export const MESSAGE_MAX_LENGTH = 2000;

const EMPTY_VALUES: ContactUsFormValues = {
    topic: '',
    name: '',
    email: '',
    phone: '',
    company: '',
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
 * State for the three-step contact form. It is static for now: nothing is sent to the backend.
 * A valid submit shows the confirmation state. Each step is validated before moving on, and the
 * first invalid field receives focus so keyboard and screen-reader users land on the problem.
 */
export function useContactForm() {
    const [stepIndex, setStepIndex] = useState(0);
    const [values, setValues] = useState<ContactUsFormValues>(EMPTY_VALUES);
    const [errors, setErrors] = useState<ContactUsFormErrors>({});
    const [submitted, setSubmitted] = useState(false);

    const step = CONTACT_FORM_STEPS[stepIndex].id;

    const setValue = useCallback((field: ContactUsFormField, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
        // Clear a field's error as soon as the visitor edits it.
        setErrors((current) =>
            current[field] ? { ...current, [field]: undefined } : current,
        );
    }, []);

    const validateStep = useCallback(
        (target: ContactUsFormStep) => {
            const stepErrors: ContactUsFormErrors = {};

            for (const field of STEP_FIELDS[target]) {
                const message = validateField(field, values);

                if (message) {
                    stepErrors[field] = message;
                }
            }

            setErrors((current) => ({ ...current, ...stepErrors }));

            const firstInvalid = STEP_FIELDS[target].find(
                (field) => stepErrors[field],
            );

            if (firstInvalid) {
                requestAnimationFrame(() =>
                    document
                        .querySelector<HTMLElement>(
                            `[data-contact-field="${firstInvalid}"]`,
                        )
                        ?.focus(),
                );

                return false;
            }

            return true;
        },
        [values],
    );

    const next = useCallback(() => {
        if (validateStep(step)) {
            setStepIndex((index) =>
                Math.min(index + 1, CONTACT_FORM_STEPS.length - 1),
            );
        }
    }, [step, validateStep]);

    const back = useCallback(() => {
        setStepIndex((index) => Math.max(index - 1, 0));
    }, []);

    const goTo = useCallback(
        (target: ContactUsFormStep) => {
            const targetIndex = CONTACT_FORM_STEPS.findIndex(
                ({ id }) => id === target,
            );

            // Earlier steps are always reachable; later ones only through validation.
            if (targetIndex <= stepIndex) {
                setStepIndex(targetIndex);
            }
        },
        [stepIndex],
    );

    const submit = useCallback(() => {
        for (const { id } of CONTACT_FORM_STEPS) {
            if (!validateStep(id)) {
                setStepIndex(
                    CONTACT_FORM_STEPS.findIndex((item) => item.id === id),
                );

                return;
            }
        }

        setSubmitted(true);
    }, [validateStep]);

    const reset = useCallback(() => {
        setValues(EMPTY_VALUES);
        setErrors({});
        setStepIndex(0);
        setSubmitted(false);
    }, []);

    return {
        step,
        stepIndex,
        isLastStep: stepIndex === CONTACT_FORM_STEPS.length - 1,
        values,
        errors,
        submitted,
        setValue,
        next,
        back,
        goTo,
        submit,
        reset,
    };
}
