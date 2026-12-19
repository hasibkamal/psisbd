import { useForm } from '@inertiajs/react';
import { useState } from 'react';

import type { UserEditFormData, UserEditStep } from '../../types/users/user-form';
import type { UserProfile } from '../../types/users/user-profile';

/**
 * Builds the Inertia form for the Edit User wizard, pre-filled from the
 * existing profile.
 */
export function useUserEditForm(user: UserProfile) {
    const form = useForm<UserEditFormData>({
        user_type: user.user_type ?? 'customer',
        name: user.name ?? '',
        email: user.email ?? '',
        phone: user.phone ?? '',
        designation: user.designation ?? '',
        code: user.code ?? '',
        alternative_email: user.alternative_email ?? '',
        alternative_phone: user.alternative_phone ?? '',
        preferred_language: user.preferred_language ?? 'en',
        photo: null,
        dob: user.dob ?? '',
        blood_group: user.blood_group ?? '',
        nid: user.nid ?? '',
        passport: user.passport ?? '',
        birth_certificate: user.birth_certificate ?? '',
        tin: user.tin ?? '',
        address: user.address ?? '',
        area: user.area ?? '',
        city: user.city ?? '',
        division: user.division ?? '',
        country: user.country ?? '',
        zone: user.zone ?? '',
        post_code: user.post_code ?? '',
    });

    const handleTypeChange = (value: string) => {
        form.setData('user_type', value as UserEditFormData['user_type']);
    };

    return { form, handleTypeChange };
}

export const USER_EDIT_STEPS: UserEditStep[] = [
    {
        key: 'account',
        label: 'Account Information',
        description: 'Set the user type, name, email and phone.',
    },
    {
        key: 'profile',
        label: 'Profile Information',
        description: 'Designation, alternate contact details, language, photo and birth info.',
    },
    {
        key: 'identity',
        label: 'Identity & Compliance',
        description: 'National ID, birth certificate, passport and TIN.',
    },
    {
        key: 'address',
        label: 'Address Information',
        description: 'Full address, area, city, division, country, zone and post code.',
    },
];

export const REQUIRED_FIELDS_BY_STEP: Array<Array<keyof UserEditFormData>> = [
    ['user_type', 'name', 'email'],
    [],
    [],
    [],
];

/** Every field rendered on each step, used to route server-side validation errors back to the right step. */
export const STEP_FIELDS: Array<Array<keyof UserEditFormData>> = [
    ['user_type', 'name', 'email', 'phone'],
    [
        'designation',
        'code',
        'alternative_email',
        'alternative_phone',
        'preferred_language',
        'photo',
        'dob',
        'blood_group',
    ],
    ['nid', 'passport', 'birth_certificate', 'tin'],
    ['address', 'area', 'city', 'division', 'country', 'zone', 'post_code'],
];

/** Index of a step by its key, or 0 if not found — used to deep-link from the Show page. */
export function findStepIndexByKey(key: string | null | undefined): number {
    const index = USER_EDIT_STEPS.findIndex((step) => step.key === key);

    return index === -1 ? 0 : index;
}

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
 * Drives the Edit User stepper: which step is active, which are done, and
 * per-step required-field validation.
 */
export function useUserEditSteps(data: UserEditFormData, initialStep = 0) {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

    const validateStep = (stepIndex: number): Partial<Record<keyof UserEditFormData, string>> => {
        const requiredFields = REQUIRED_FIELDS_BY_STEP[stepIndex] ?? [];
        const errors: Partial<Record<keyof UserEditFormData, string>> = {};

        requiredFields.forEach((field) => {
            if (String(data[field] ?? '').trim().length === 0) {
                errors[field] = 'This field is required.';
            }
        });

        return errors;
    };

    const goNext = () => {
        setCompletedSteps((prev) => new Set(prev).add(USER_EDIT_STEPS[currentStep].key));
        setCurrentStep((step) => Math.min(step + 1, USER_EDIT_STEPS.length - 1));
    };

    const goBack = () => {
        setCurrentStep((step) => Math.max(step - 1, 0));
    };

    const goToStep = (index: number) => {
        setCurrentStep(index);
    };

    return {
        steps: USER_EDIT_STEPS,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        isLastStep: currentStep === USER_EDIT_STEPS.length - 1,
    };
}