import { useState } from 'react';

import type { SliderFormData } from '../../types/sliders/slider';

export const SLIDER_FORM_STEPS = [
    {
        key: 'general',
        label: 'General Information',
        description: 'Title, description, image, sort order, and status.',
    },
    {
        key: 'seo',
        label: 'SEO Information',
        description: 'Meta tags, canonical URL, and Open Graph settings.',
    },
];

export const REQUIRED_FIELDS_BY_STEP: Array<Array<keyof SliderFormData>> = [
    ['title', 'image'],
    [],
];

/** Image isn't required when editing — the slider already has one, and the field is only for replacing it. */
export const EDIT_REQUIRED_FIELDS_BY_STEP: Array<Array<keyof SliderFormData>> =
    [['title'], []];

export const STEP_FIELDS: Array<Array<keyof SliderFormData>> = [
    ['title', 'description', 'image', 'status', 'sort_order', 'is_archive'],
    [
        'seo_meta_title',
        'seo_meta_keywords',
        'seo_meta_description',
        'seo_canonical_url',
        'seo_og_title',
        'seo_og_description',
        'seo_og_image',
    ],
];

export function findStepForErrors(errorFields: string[]): number | null {
    for (let step = 0; step < STEP_FIELDS.length; step++) {
        if (STEP_FIELDS[step].some((field) => errorFields.includes(field))) {
            return step;
        }
    }

    return null;
}

/**
 * Drives the Create/Edit Slider stepper: which step is active, which are
 * done, and per-step required-field validation.
 */
export function useSliderFormSteps(
    data: SliderFormData,
    initialStep = 0,
    isEditing = false,
) {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(
        new Set(),
    );

    const validateStep = (
        stepIndex: number,
    ): Partial<Record<keyof SliderFormData, string>> => {
        const requiredFields = isEditing
            ? (EDIT_REQUIRED_FIELDS_BY_STEP[stepIndex] ?? [])
            : (REQUIRED_FIELDS_BY_STEP[stepIndex] ?? []);
        const errors: Partial<Record<keyof SliderFormData, string>> = {};

        requiredFields.forEach((field) => {
            if (String(data[field] ?? '').trim().length === 0) {
                errors[field] = 'This field is required.';
            }
        });

        return errors;
    };

    const goNext = () => {
        setCompletedSteps((prev) =>
            new Set(prev).add(SLIDER_FORM_STEPS[currentStep].key),
        );
        setCurrentStep((step) =>
            Math.min(step + 1, SLIDER_FORM_STEPS.length - 1),
        );
    };

    const goBack = () => {
        setCurrentStep((step) => Math.max(step - 1, 0));
    };

    const goToStep = (index: number) => {
        setCurrentStep(index);
    };

    const resetSteps = () => {
        setCurrentStep(0);
        setCompletedSteps(new Set());
    };

    return {
        steps: SLIDER_FORM_STEPS,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        resetSteps,
        isLastStep: currentStep === SLIDER_FORM_STEPS.length - 1,
    };
}
