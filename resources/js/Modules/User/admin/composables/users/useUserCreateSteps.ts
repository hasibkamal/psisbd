import { useState } from 'react';

import type { UserCreateFormData, UserCreateStep } from '../../types/users/user-form';

export const USER_CREATE_STEPS: UserCreateStep[] = [
    {
        key: 'account',
        label: 'Account Information',
        description: 'Set the user type, name, email, phone and password.',
    },
    {
        key: 'profile',
        label: 'Profile Information',
        description: 'Designation, alternate contact details, language, photo and birth info.',
    },
    {
        key: 'identity',
        label: 'Identity & Compliance',
        description: 'National ID, birth certificate, passport and TIN numbers.',
    },
    {
        key: 'address',
        label: 'Address Information',
        description: 'Full address, area, city, division, country, zone and post code.',
    },
];

export const REQUIRED_FIELDS_BY_STEP: Array<Array<keyof UserCreateFormData>> = [
    ['user_type', 'name', 'email', 'password', 'password_confirmation'],
    [],
    [],
    [],
];

/** Every field rendered on each step, used to route server-side validation errors back to the right step. */
export const STEP_FIELDS: Array<Array<keyof UserCreateFormData>> = [
    ['user_type', 'name', 'email', 'phone', 'password', 'password_confirmation'],
    ['designation', 'alternative_email', 'alternative_phone', 'photo', 'dob', 'blood_group'],
    ['nid', 'passport', 'birth_certificate', 'tin'],
    ['address', 'area', 'city', 'division', 'country', 'zone', 'post_code'],
];

/** Lowest step index containing any of the given error fields, or null if none match. */
export function findStepForErrors(errorFields: string[]): number | null {
    for (let step = 0; step < STEP_FIELDS.length; step++) {
        if (STEP_FIELDS[step].some((field) => errorFields.includes(field))) {
            return step;
        }
    }

    return null;
}

/**
 * Drives the Create User stepper: which step is active, which are done,
 * and per-step required-field validation. Errors are reported through the
 * same shape Inertia's useForm errors use, so they render via the existing
 * field components without a separate error-display path.
 */
export function useUserCreateSteps(data: UserCreateFormData) {
    const [currentStep, setCurrentStep] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

    const validateStep = (stepIndex: number): Partial<Record<keyof UserCreateFormData, string>> => {
        const requiredFields = REQUIRED_FIELDS_BY_STEP[stepIndex] ?? [];
        const errors: Partial<Record<keyof UserCreateFormData, string>> = {};

        requiredFields.forEach((field) => {
            if (String(data[field] ?? '').trim().length === 0) {
                errors[field] = 'This field is required.';
            }
        });

        if (
            stepIndex === 0 &&
            !errors.password &&
            !errors.password_confirmation &&
            data.password !== data.password_confirmation
        ) {
            errors.password_confirmation = 'Passwords do not match.';
        }

        return errors;
    };

    const goNext = () => {
        setCompletedSteps((prev) => new Set(prev).add(USER_CREATE_STEPS[currentStep].key));
        setCurrentStep((step) => Math.min(step + 1, USER_CREATE_STEPS.length - 1));
    };

    const goBack = () => {
        setCurrentStep((step) => Math.max(step - 1, 0));
    };

    const goToStep = (index: number) => {
        setCurrentStep(index);
    };

    return {
        steps: USER_CREATE_STEPS,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        isLastStep: currentStep === USER_CREATE_STEPS.length - 1,
    };
}
