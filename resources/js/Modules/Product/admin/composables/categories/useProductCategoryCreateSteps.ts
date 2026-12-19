import { useState } from 'react';

import type { ProductCategoryCreateFormData, ProductCategoryCreateStep } from '../../types/categories/category-form';

export const PRODUCT_CATEGORY_CREATE_STEPS: ProductCategoryCreateStep[] = [
    {
        key: 'general',
        label: 'General Information',
        description: 'Name, image, description, status, sort order and featured flag.',
    },
    {
        key: 'seo',
        label: 'SEO Information',
        description: 'Meta title, description and Open Graph tags.',
    },
];

export const REQUIRED_FIELDS_BY_STEP: Array<Array<keyof ProductCategoryCreateFormData>> = [
    ['name', 'image', 'description', 'status'],
    [],
];

/** Every field rendered on each step, used to route server-side validation errors back to the right step. */
export const STEP_FIELDS: Array<Array<keyof ProductCategoryCreateFormData>> = [
    ['name', 'image', 'description', 'status', 'sort_order', 'is_featured'],
    ['seo_meta_title', 'seo_meta_keywords', 'seo_meta_description', 'seo_og_title', 'seo_og_description', 'seo_og_image'],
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
 * Drives the Create Category stepper: which step is active, which are done,
 * and per-step required-field validation. Errors are reported through the
 * same shape Inertia's useForm errors use, so they render via the existing
 * field components without a separate error-display path.
 */
export function useProductCategoryCreateSteps(data: ProductCategoryCreateFormData) {
    const [currentStep, setCurrentStep] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

    const validateStep = (stepIndex: number): Partial<Record<keyof ProductCategoryCreateFormData, string>> => {
        const requiredFields = REQUIRED_FIELDS_BY_STEP[stepIndex] ?? [];
        const errors: Partial<Record<keyof ProductCategoryCreateFormData, string>> = {};

        requiredFields.forEach((field) => {
            if (field === 'image') {
                if (!data.image) {
                    errors.image = 'This field is required.';
                }

                return;
            }

            if (String(data[field] ?? '').trim().length === 0) {
                errors[field] = 'This field is required.';
            }
        });

        return errors;
    };

    const goNext = () => {
        setCompletedSteps((prev) => new Set(prev).add(PRODUCT_CATEGORY_CREATE_STEPS[currentStep].key));
        setCurrentStep((step) => Math.min(step + 1, PRODUCT_CATEGORY_CREATE_STEPS.length - 1));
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
        steps: PRODUCT_CATEGORY_CREATE_STEPS,
        currentStep,
        completedSteps,
        validateStep,
        goNext,
        goBack,
        goToStep,
        resetSteps,
        isLastStep: currentStep === PRODUCT_CATEGORY_CREATE_STEPS.length - 1,
    };
}